import { NextResponse, type NextRequest } from "next/server";
import { DEMO_COOKIE } from "@/lib/demo-mode";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const res = NextResponse.redirect(new URL("/dashboard", request.url));
  res.cookies.set(DEMO_COOKIE, "1", {
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
    sameSite: "lax",
    httpOnly: false,
  });
  return res;
}
