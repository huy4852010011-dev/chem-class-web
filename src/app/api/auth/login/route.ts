import { NextRequest, NextResponse } from "next/server";
import {
  checkLoginRateLimit,
  clearLoginFailures,
  hashPassword,
  recordLoginFailure,
  sanitizePublicAccount,
  setSessionCookie,
  verifyPassword,
} from "@/lib/server-security";
import {
  dbFindAccountByEmail,
  dbUpdateAccountById,
  getSecurityMode,
  isServerSupabaseConfigured,
} from "@/lib/server-supabase";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  if (!isServerSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Hệ thống Supabase chưa được cấu hình trên server." },
      { status: 500 }
    );
  }

  let body: { email?: string; password?: string; rememberMe?: boolean };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu gửi lên không hợp lệ." },
      { status: 400 }
    );
  }

  const email = (body.email || "").trim().toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  const rememberMe = body.rememberMe !== false;

  if (!email || !email.includes("@")) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng nhập email đã được thầy Huy cấp." },
      { status: 400 }
    );
  }
  if (!password) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng nhập mật khẩu." },
      { status: 400 }
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const rateKey = `${ip}:${email}`;
  const limit = checkLoginRateLimit(rateKey);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Bạn đã nhập sai quá nhiều lần. Vui lòng thử lại sau ${Math.ceil(
          limit.retryAfterSeconds / 60
        )} phút.`,
      },
      { status: 429 }
    );
  }

  try {
    const row = await dbFindAccountByEmail(email);
    if (!row || !row.password) {
      recordLoginFailure(rateKey);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email này chưa được đăng ký hoặc đã bị thu hồi trong Lớp Hóa Thầy Huy. Vui lòng liên hệ thầy.",
        },
        { status: 401 }
      );
    }

    const { valid, needsRehash } = verifyPassword(password, row.password);
    if (!valid) {
      recordLoginFailure(rateKey);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Mật khẩu chưa đúng. Vui lòng kiểm tra lại (có phân biệt chữ hoa/thường).",
        },
        { status: 401 }
      );
    }

    clearLoginFailures(rateKey);

    // Automatically upgrade legacy plaintext password in DB to salted scrypt hash
    if (needsRehash) {
      try {
        await dbUpdateAccountById(row.id, {
          password: hashPassword(password),
        });
      } catch {
        // Non-blocking: login still succeeds
      }
    }

    const publicAccount = sanitizePublicAccount(row);
    const res = NextResponse.json({
      ok: true,
      account: publicAccount,
      securityMode: getSecurityMode(),
    });
    setSessionCookie(
      res,
      {
        id: publicAccount.id,
        email: publicAccount.email,
        role: publicAccount.role,
      },
      rememberMe
    );
    return res;
  } catch (err) {
    console.error("[api/auth/login] error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Không thể kết nối máy chủ cơ sở dữ liệu. Vui lòng thử lại sau.",
      },
      { status: 500 }
    );
  }
}
