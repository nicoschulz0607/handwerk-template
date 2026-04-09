import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "demo_auth";

export async function POST(req: NextRequest) {
  const { password } = await req.json();

  if (password !== process.env.DEMO_PASSWORD) {
    return NextResponse.json({ error: "Falsches Passwort" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, password, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 Tage
    path: "/",
  });
  return res;
}
