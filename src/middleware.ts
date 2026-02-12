import { NextRequest, NextResponse } from "next/server";

const PROTECTED_PATHS = ["/valentine", "/api/send-notification"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isProtected = PROTECTED_PATHS.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );

  if (!isProtected) return NextResponse.next();

  const secret = process.env.SECRET_CODE;
  if (!secret) return NextResponse.next(); // no code configured → open access

  const expectedToken = Buffer.from(`valentine_auth_${secret}`).toString(
    "base64"
  );

  // Check cookie
  const cookie = req.cookies.get("valentine_token")?.value;
  if (cookie === expectedToken) return NextResponse.next();

  // Check Authorization header (for API calls)
  const authHeader = req.headers.get("authorization");
  if (authHeader === `Bearer ${expectedToken}`) return NextResponse.next();

  // Not authenticated — redirect pages, 401 for API
  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const url = req.nextUrl.clone();
  url.pathname = "/";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/valentine/:path*", "/api/send-notification/:path*"],
};
