import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/server-security";
import {
  getSecurityMode,
  getVerifiedServerSession,
} from "@/lib/server-supabase";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const account = await getVerifiedServerSession(req);
  if (!account) {
    const res = NextResponse.json(
      { authenticated: false, securityMode: getSecurityMode() },
      { status: 401 }
    );
    clearSessionCookie(res);
    return res;
  }

  return NextResponse.json({
    authenticated: true,
    account,
    securityMode: getSecurityMode(),
  });
}
