import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { cache } from "react";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY!;

export const createClient = cache(async () => {
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          console.error("Failed to set cookies while creating supabase client");
        }
      },
    },
  });
});

export function createSudoClient() {
  return createServerClient(supabaseUrl, supabaseSecretKey, {
    cookies: {
      getAll() {
        return null;
      },
    },
  });
}

export function createClientISR() {
  return createServerClient(supabaseUrl, supabaseSecretKey, {
    cookies: {
      getAll() {
        return null;
      },
    },
  });
}
