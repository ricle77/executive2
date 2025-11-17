"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { loginSchema } from "@/lib/validation-schemas/login";
import { createClient } from "@/utils/supabase/server";

function validateForm(formData: FormData) {
  const { data, error } = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });

  if (error) return error.message;
  else return { ...data };
}

export async function loginAction(_prevState: any, formData: FormData) {
  const validation = validateForm(formData);

  if (typeof validation === "string") return validation;

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: validation.username,
    password: validation.password,
  });

  if (error) return { message: error.message };

  revalidatePath("/", "layout");
  redirect("/");
}
