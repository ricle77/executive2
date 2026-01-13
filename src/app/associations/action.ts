"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { SumUp } from "@sumup/sdk";

import { createClient } from "@/utils/supabase/server";

// ZOD VALIDATION SCHEMA
const associationSchema = z.object({
  email: z.string().min(1, "L'email est invalide"),
  tpe_code: z.string().min(1, "Le code du TPE est requis"),
});

// SERVER ACTION FUNCTION
export async function associationAction(_prevState: any, formData: FormData) {
  const supabase = await createClient();

  // Afficher le user connecté 
  const { data: { user } } = await supabase.auth.getUser();

  // Form data validation
  const validatedData = associationSchema.safeParse({
    email: formData.get("email"),
    tpe_code: formData.get("tpe_code"),
  });

  if (validatedData.error) {
    console.error(validatedData.error);

    return {
      success: false,
      message: validatedData.error.message,
    };
  }

  // Get user ID from email
  // Echoue si l'utilisateur n'est pas connecté.
  // TODO : afficher un message clair si retour : JSON object requested, multiple (or no) rows returned
  const { data: userData, error: userError } = await supabase
    .from("users")
    .select("id")
    .eq("email", validatedData.data.email)
    .single();

  if (userError) {
    console.error(userError);

    return {
      success: false,
      message: userError.message,
    };
  }

  // Call SUMUP API to pair TPE
  const SUMUP_API_KEY = process.env.SUMUP_API_KEY;
  const SUMUP_MERCHANT_CODE = process.env.SUMUP_MERCHANT_CODE;

  if (!SUMUP_API_KEY || !SUMUP_MERCHANT_CODE) {
    return {
      success: false,
      message: "Configuration SumUp manquante. Veuillez contacter l'administrateur.",
    };
  }

  const sumupClient = new SumUp({ apiKey: SUMUP_API_KEY });
  const {success, data, message} = await sumupClient.readers.create(SUMUP_MERCHANT_CODE, {
    pairing_code: validatedData.data.tpe_code,
    name: validatedData.data.email,
  }).then((response: unknown) => {
    console.log(response);
    return {
      success: true,
      message: "Pairing réussi.",
      data: response,
    };
  }).catch((error: unknown) => {
    console.error(error);
    
    return {
      success: false,
      message: "Le code du TPE est invalide. Veuillez réessayer.",
      data: null,
    };
  });

  if(success === false) {
    return {
      success: false,
      message: message,
      data: null,
    };
  }

  // TODO : Traiter erreurs API


  // Upsert association into the database
  // pairingResult.id est l'id du TPE retourné par l'API SUMUP.
  const { error } = await supabase
    .from("tpe_associations")
    .upsert(
      { user_id: userData.id, tpe_code: data.id, updated_at: new Date().toISOString() },
      { onConflict: "user_id" }
    );

  if (error) {
    console.error(error);

    return {
      success: false,
      message: error.message,
    };
  }

  revalidatePath("/association");
  revalidatePath("/logs");

  return {
    success: true,
    message: "Association réussie.",
  };
}
