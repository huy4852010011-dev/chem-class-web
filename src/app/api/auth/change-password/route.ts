import { NextRequest, NextResponse } from "next/server";
import { hashPassword, verifyPassword } from "@/lib/server-security";
import {
  dbFindAccountByEmail,
  dbUpdateAccountById,
  getVerifiedServerSession,
} from "@/lib/server-supabase";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const session = await getVerifiedServerSession(req);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Phiên đăng nhập đã hết hạn hoặc tài khoản không còn tồn tại." },
      { status: 401 }
    );
  }

  let body: { currentPassword?: string; newPassword?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu gửi lên không hợp lệ." },
      { status: 400 }
    );
  }

  const currentPassword =
    typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newPassword =
    typeof body.newPassword === "string" ? body.newPassword.trim() : "";

  if (newPassword.length < 4) {
    return NextResponse.json(
      { ok: false, error: "Mật khẩu mới cần ít nhất 4 ký tự." },
      { status: 400 }
    );
  }

  try {
    const row = await dbFindAccountByEmail(session.email);
    if (!row || !row.password) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy tài khoản hiện tại." },
        { status: 404 }
      );
    }

    const { valid } = verifyPassword(currentPassword, row.password);
    if (!valid) {
      return NextResponse.json(
        { ok: false, error: "Mật khẩu hiện tại không chính xác." },
        { status: 400 }
      );
    }

    await dbUpdateAccountById(row.id, {
      password: hashPassword(newPassword),
      password_changed_by_student: row.role === "student",
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/auth/change-password] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể cập nhật mật khẩu lên đám mây. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
