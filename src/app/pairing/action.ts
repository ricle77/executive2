"use server";

import { SumUp } from "@sumup/sdk";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { TPEAssociation } from "@/lib/dto/TPEAssociations";
import { Result } from "@/utils/functions/result";
import { createClient } from "@/utils/supabase/server";

const SUMUP_API_KEY = process.env.SUMUP_API_KEY;
const SUMUP_MERCHANT_CODE = process.env.SUMUP_MERCHANT_CODE;

const associationSchema = z.object({
  email: z.string().min(1, "L'email est invalide"),
  tpe_code: z.string().min(1, "Le code du TPE est requis"),
});

// SERVER ACTION FUNCTION
export async function associationAction(_: unknown, formData: FormData) {
  // Form data validation
  const {
    data: parseData,
    error: parseError,
    success: parseSuccess,
  } = associationSchema.safeParse(Object.fromEntries(formData));

  if (!parseSuccess) {
    console.error(z.prettifyError(parseError));
    return Result({ success: false, data: null, problem: { title: parseError.message } });
  }

  // Call SUMUP API to pair TPE
  if (!SUMUP_API_KEY || !SUMUP_MERCHANT_CODE) {
    console.error(new Error("Configuration SumUp manquante. Veuillez contacter l'administrateur."));
    return Result({
      success: false,
      data: null,
      problem: { title: "Configuration SumUp manquante. Veuillez contacter l'administrateur." },
    });
  }

  const sumupClient = new SumUp({ apiKey: SUMUP_API_KEY });

  const {
    success: sumupSuccess,
    data: sumupData,
    problem: sumupError,
  } = await sumupClient.readers
    .create(SUMUP_MERCHANT_CODE, { name: parseData.email, pairing_code: parseData.tpe_code })
    .then((reader: SumUp.Readers.Reader) => Result({ success: true, data: reader, problem: null }))
    .catch(({ error }: Readonly<{ error: SumUp.Readers.Problem }>) =>
      Result({ success: false, data: null, problem: error }),
    );

  if (sumupSuccess === false) {
    console.error(sumupError);
    return Result({ success: false, data: null, problem: "Le code du TPE est invalide. Veuillez réessayer." });
  }

  console.log(sumupData);

  const supabase = await createClient();

  const { data: userData, error: userError } = await supabase
    .from("users")
    .select("id")
    .eq("email", parseData.email)
    .single();

  if (userError) {
    console.error(userError);
    return Result({ success: false, data: null, problem: { title: userError.message } });
  }

  const { success, data, error } = TPEAssociation.safeParse({
    borne_id: userData.id,
    tpe_id: sumupData.id,
    serial_number: sumupData.device.identifier,
  });

  if (!success) {
    console.error(z.prettifyError(error));
    return Result({ success: false, data: null, problem: { title: "Erreur de validation des données" } });
  }

  // Upsert association into the database
  // pairingResult.id est l'id du TPE retourné par l'API SUMUP.
  const { error: associationError } = await supabase.from("tpe_pairings").upsert(data);

  if (associationError) {
    console.error(associationError);
    return Result({ success: false, data: null, problem: { title: associationError.message } });
  }

  revalidatePath("/association");
  revalidatePath("/logs");

  return Result({ success: true, data: "Association réussie.", problem: null });
}
