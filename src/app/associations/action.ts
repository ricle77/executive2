"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { createClient } from "@/utils/supabase/server";

// ZOD VALIDATION SCHEMA
const associationSchema = z.object({
  email: z.string().min(1, "L'email est invalide"),
  tpe_code: z.string().min(1, "Le code du TPE est requis"),
});

// SERVER ACTION FUNCTION
export async function associationAction(_prevState: any, formData: FormData) {
  const supabase = await createClient();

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

  // Upsert association into the database
  const { error } = await supabase
    .from("tpe_associations")
    .upsert(
      { user_id: userData.id, tpe_code: validatedData.data.tpe_code, updated_at: new Date().toISOString() },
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
