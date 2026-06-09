import { type NextRequest, NextResponse } from "next/server";

const REFRESH_COOKIE = "refresh_token";

/**
 * Stores the refresh token in an httpOnly cookie (§E) so JS can't read it.
 * CUSTOMIZE: validate the token / set max-age to match your backend.
 */
export async function POST(request: NextRequest) {
  const { refreshToken } = (await request.json().catch(() => ({}))) as {
    refreshToken?: string;
  };
  if (!refreshToken) {
    return NextResponse.json({ error: "missing refreshToken" }, { status: 400 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(REFRESH_COOKIE, refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(REFRESH_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
