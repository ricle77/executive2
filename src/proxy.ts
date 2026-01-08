import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/utils/supabase/middleware";
import { createClient } from "./utils/supabase/server";

// 🚧 V0 proxy
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const db = await createClient();

  const {
    data: { user },
  } = await db.auth.getUser();

  if (user) {
    const isAdminRoute = pathname.startsWith("/associations") || pathname.startsWith("/logs") || pathname.startsWith("/logout");

    if (!user.email?.startsWith("borne") && !isAdminRoute) {
      return NextResponse.redirect(new URL("/associations", request.url));
    } else if (user.email?.startsWith("borne") && isAdminRoute) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return process.env.NODE_ENV === "production" ? await updateSession(request) : NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    "/((?!_next/static|_next/image|favicon.ico|manifest\\.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
