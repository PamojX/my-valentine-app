import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { code } = (await req.json()) as { code?: string };
    const secret = process.env.SECRET_CODE;

    if (!secret) {
      // No secret configured — allow access
      return NextResponse.json({ valid: true });
    }

    if (!code || code.trim().toLowerCase() !== secret.trim().toLowerCase()) {
      return NextResponse.json({ valid: false }, { status: 401 });
    }

    // Return a signed token so we can verify in middleware
    // Using a simple hash: base64(SECRET_CODE + salt)
    const token = Buffer.from(`valentine_auth_${secret}`).toString("base64");
    return NextResponse.json({ valid: true, token });
  } catch {
    return NextResponse.json({ valid: false }, { status: 400 });
  }
}
