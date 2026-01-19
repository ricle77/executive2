"use server";

import { SumUp } from "@sumup/sdk";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { createClient } from "@/utils/supabase/server";

const SUMUP_API_KEY = process.env.SUMUP_API_KEY;
const SUMUP_MERCHANT_CODE = process.env.SUMUP_MERCHANT_CODE;

const associationSchema = z.object({
  email: z.string().min(1, "L'email est invalide"),
  tpe_code: z.string().min(1, "Le code du TPE est requis"),
});

// SERVER ACTION FUNCTION
export async function associationAction(_prevState: unknown, formData: FormData) {
  // Form data validation
  const {
    data: parseData,
    error: parseError,
    success: parseSuccess,
  } = associationSchema.safeParse(Object.fromEntries(formData));

  if (!parseSuccess) {
    console.error(parseError);
    return { success: false, data: null, error: parseError.message };
  }

  const supabase = await createClient();

  // Get user ID from email
  // Echoue si l'utilisateur n'est pas connecté.
  // TODO : afficher un message clair si retour : JSON object requested, multiple (or no) rows returned
  const { data: userData, error: userError } = await supabase
    .from("users")
    .select("id")
    .eq("email", parseData.email)
    .single();

  if (userError) {
    console.error(userError);
    return { success: false, data: null, error: userError.message };
  }

  // Call SUMUP API to pair TPE
  if (!SUMUP_API_KEY || !SUMUP_MERCHANT_CODE) {
    console.error(new Error("Configuration SumUp manquante. Veuillez contacter l'administrateur."));
    return { success: false, data: null, error: "Configuration SumUp manquante. Veuillez contacter l'administrateur." };
  }

  const sumupClient = new SumUp({ apiKey: SUMUP_API_KEY });

  const {
    success: sumupSuccess,
    data: sumupData,
    error: sumupError,
  } = await sumupClient.readers
    .create(SUMUP_MERCHANT_CODE, { name: parseData.email, pairing_code: parseData.tpe_code })
    .then((reader: SumUp.Readers.Reader) => {
      console.log(reader);
      return { success: true, data: reader, error: null };
    })
    .catch(({ error }: Readonly<{ error: SumUp.Readers.Problem }>) => {
      console.log(error);
      return { success: false, data: null, error: "Le code du TPE est invalide. Veuillez réessayer." };
    });

  if (sumupSuccess === false) {
    console.error(sumupError);
    return { success: false, data: null, error: sumupError };
  }

  // Upsert association into the database
  // pairingResult.id est l'id du TPE retourné par l'API SUMUP.
  const { error } = await supabase.from("tpe_associations").upsert({ user_id: userData.id, tpe_code: sumupData?.id });

  if (error) {
    console.error(error);
    return { success: false, data: null, error: error.message };
  }

  revalidatePath("/association");
  revalidatePath("/logs");

  return { success: true, data: "Association réussie.", error: null };
}
