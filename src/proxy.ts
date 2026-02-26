import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/middleware";

// 🚧 V0 proxy
export async function proxy(request: Readonly<NextRequest>) {
  const { pathname } = request.nextUrl;

  /* ------------------------------------------------------------------------ */

  const { supabase, response } = await createClient(request);

  if (!response.ok) {
    return response;
  }

  /* ------------------------------------------------------------------------ */

  const { data, error } = await supabase.auth.getClaims();

  if (error) {
    console.error(error.message);
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (!data) {
    return !(pathname.startsWith("/login") || pathname.startsWith("/auth"))
      ? NextResponse.redirect(new URL("/login", request.url))
      : NextResponse.next();
  }

  /* ------------------------------------------------------------------------ */

  const isAdminRoute = pathname.startsWith("/pairing") || pathname.startsWith("/logs");

  if (pathname.startsWith("/logout")) {
    return NextResponse.next();
  } else if (data.claims.email?.startsWith("borne") && isAdminRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  } else if (data.claims.email?.startsWith("admin") && !isAdminRoute) {
    return NextResponse.redirect(new URL("/pairing", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|sw.js).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
