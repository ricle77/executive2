import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { cache } from "react";

const supabaseUrl =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_SUPABASE_URL
    : process.env.NEXT_PUBLIC_SUPABASE_URL_DEV;

const supabaseKey =
  process.env.NODE_ENV === "production"
    ? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
    : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY_DEV;

const supabaseSecretKey =
  process.env.NODE_ENV === "production"
    ? process.env.SUPABASE_SECRET_KEY
    : process.env.SUPABASE_SERVICE_ROLE_KEY_DEV;

export const createClient = cache(() => {
  const cookieStore = cookies();

  // biome-ignore lint/style/noNonNullAssertion: no issue with env variable
  return createServerClient(supabaseUrl!, supabaseKey!, {
    cookies: {
      async getAll() {
        return (await cookieStore).getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(async ({ name, value, options }) =>
            (await cookieStore).set(name, value, options),
          );
        } catch {}
      },
    },
  });
});

export const createClientISR = () => {
  // biome-ignore lint/style/noNonNullAssertion: no issue with env variable
  return createServerClient(supabaseUrl!, supabaseSecretKey!, {
    cookies: {
      getAll() {
        return null;
      },
    },
  });
};
