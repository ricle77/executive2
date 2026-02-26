import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
import { cache } from "react";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const createClient = cache(async (request: Readonly<NextRequest>) => {
  const { pathname } = request.nextUrl;

  /* ------------------------------------------------------------------------ */

  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      // 🚧 There's possibly room for optimization in the setAll function
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  /* ------------------------------------------------------------------------ */

  const { data, error } = await supabase.auth.getClaims();

  if (error) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    console.error(error.message);
    return { supabase, response };
  }

  if (!data && !(pathname.startsWith("/login") || pathname.startsWith("/auth"))) {
    console.log(pathname);
    const response = NextResponse.redirect(new URL("/login", request.url));
    // console.error("Not logged in");
    return { supabase, response };
  }

  /* ------------------------------------------------------------------------ */

  return { supabase, response };
});
