import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth-cookie";

// Gate the dashboard (and future editor) on a session. Cookie-presence only —
// real validation happens in requireUser(). Clerk's middleware replaces this.
export function middleware(req: NextRequest) {
  const signedIn = req.cookies.has(SESSION_COOKIE);
  if (!signedIn) {
    const url = req.nextUrl.clone();
    url.pathname = "/sign-in";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
