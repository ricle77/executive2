import { createBrowserClient } from "@supabase/ssr";
import { cache } from "react";

const supabaseUrl = process.env.NODE_ENV === "production"
  ? process.env.NEXT_PUBLIC_SUPABASE_URL
  : process.env.NEXT_PUBLIC_SUPABASE_URL_DEV;
const supabaseKey = process.env.NODE_ENV === "production"
  ? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
  : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY_DEV;

export const createClient = cache(() =>
  createBrowserClient(supabaseUrl!, supabaseKey!)
);
