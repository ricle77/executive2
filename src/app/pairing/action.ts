"use server";

import { SumUp } from "@sumup/sdk";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { TPEAssociation } from "@/lib/dto/TPEAssociations";
import { Failure, Success } from "@/utils/functions/result";
import { createClient } from "@/utils/supabase/server";

const SUMUP_API_KEY = process.env.SUMUP_API_KEY;
const SUMUP_MERCHANT_CODE = process.env.SUMUP_MERCHANT_CODE;

const associationSchema = z.object({
  user_id: z.string().min(1, "L'identifiant de la borne est requis"),
  tpe_code: z.string().min(1, "Le code du TPE est requis"),
});

export async function associationAction(_: unknown, formData: FormData) {
  // Authenticate — server actions are public endpoints, cannot rely on middleware alone
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    console.error(new Error("Non authentifié. Veuillez vous reconnecter."));
    return Failure(new Error("Non authentifié. Veuillez vous reconnecter."));
  }

  // Form data validation
  const {
    data: parseData,
    error: parseError,
    success: parseSuccess,
  } = associationSchema.safeParse(Object.fromEntries(formData));

  if (!parseSuccess) {
    console.error(z.prettifyError(parseError));
    return Failure(new Error(parseError.message));
  }

  // Call SUMUP API to pair TPE
  if (!SUMUP_API_KEY || !SUMUP_MERCHANT_CODE) {
    console.error(new Error("Configuration SumUp manquante. Veuillez contacter l'administrateur."));
    return Failure(new Error("Configuration SumUp manquante. Veuillez contacter l'administrateur."));
  }

  const sumupClient = new SumUp({ apiKey: SUMUP_API_KEY });

  const {
    success: sumupSuccess,
    data: sumupData,
    error: sumupError,
  } = await sumupClient.readers
    .create(SUMUP_MERCHANT_CODE, { name: parseData.user_id, pairing_code: parseData.tpe_code })
    .then((reader: SumUp.Readers.Reader) => Success(reader))
    .catch(({ error }: Readonly<{ error: SumUp.Readers.Problem }>) => Failure(new Error(error.title)));

  if (sumupSuccess === false) {
    console.log(3);
    console.error(sumupError);
    return Failure(new Error("Le code du TPE est invalide. Veuillez réessayer."));
  }

  const { data: userData, error: userError } = await supabase
    .from("users")
    .select("id")
    .eq("email", parseData.user_id)
    .single();

  if (userError) {
    console.log(2);
    console.error(userError);
    return Failure(new Error(userError.message));
  }

  const { success, data, error } = TPEAssociation.safeParse({
    user_id: userData.id,
    tpe_code: sumupData.id,
    serial_number: sumupData.device.identifier,
  });

  if (!success) {
    console.error(z.prettifyError(error));
    return Failure(new Error("Erreur de validation des données"));
  }

  // Upsert association into the database
  // pairingResult.id est l'id du TPE retourné par l'API SUMUP.
  console.log(data);
  const { error: associationError } = await supabase.from("tpe_associations").upsert(data);

  if (associationError) {
    console.log(1);
    console.error(associationError);
    return Failure(new Error(associationError.message));
  }

  revalidatePath("/pairing");
  revalidatePath("/logs");
  return Success("Association réussie.");
}
