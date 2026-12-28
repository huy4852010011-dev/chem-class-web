import { NextRequest, NextResponse } from "next/server";
import { hashPassword } from "@/lib/server-security";
import {
  dbDeleteAccount,
  dbFindAccountByEmail,
  dbFindAccountById,
  dbInsertAccount,
  dbListAllProgress,
  dbListPublicAccounts,
  dbUpdateAccountById,
  getSecurityMode,
  getVerifiedServerSession,
} from "@/lib/server-supabase";

export const runtime = "nodejs";

async function requireTeacher(req: NextRequest) {
  const session = await getVerifiedServerSession(req);
  if (!session) {
    return {
      ok: false as const,
      res: NextResponse.json(
        { ok: false, error: "Vui lòng đăng nhập lại." },
        { status: 401 }
      ),
    };
  }
  if (session.role !== "teacher") {
    return {
      ok: false as const,
      res: NextResponse.json(
        { ok: false, error: "Chỉ tài khoản Giáo viên mới có quyền thực hiện thao tác này." },
        { status: 403 }
      ),
    };
  }
  return { ok: true as const, session };
}

export async function GET(req: NextRequest) {
  const auth = await requireTeacher(req);
  if (!auth.ok) return auth.res;

  try {
    const [accounts, progressMap] = await Promise.all([
      dbListPublicAccounts(),
      dbListAllProgress(),
    ]);
    const students = accounts.filter((a) => a.role === "student");
    return NextResponse.json({
      ok: true,
      students,
      progressMap,
      securityMode: getSecurityMode(),
    });
  } catch (err) {
    console.error("[api/teacher/accounts GET] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể tải danh sách học sinh từ Supabase." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireTeacher(req);
  if (!auth.ok) return auth.res;

  let body: {
    name?: string;
    email?: string;
    password?: string;
    assignedGrade?: number;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu không hợp lệ." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim().toLowerCase();
  const password = (body.password || "").trim();
  const assignedGrade: 10 | 11 | 12 =
    body.assignedGrade === 11 ? 11 : body.assignedGrade === 12 ? 12 : 10;

  if (!name) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng nhập họ tên học sinh." },
      { status: 400 }
    );
  }
  if (!email || !email.includes("@")) {
    return NextResponse.json(
      { ok: false, error: "Email không hợp lệ." },
      { status: 400 }
    );
  }
  if (password.length < 4) {
    return NextResponse.json(
      { ok: false, error: "Mật khẩu cấp cần ít nhất 4 ký tự." },
      { status: 400 }
    );
  }

  try {
    const existing = await dbFindAccountByEmail(email);
    if (existing) {
      return NextResponse.json(
        { ok: false, error: "Email học sinh này đã tồn tại trên hệ thống." },
        { status: 409 }
      );
    }

    const account = await dbInsertAccount({
      id: `acc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      email,
      password: hashPassword(password),
      role: "student",
      assigned_grade: assignedGrade,
      created_at: new Date().toISOString().slice(0, 10),
      password_changed_by_student: false,
    });

    return NextResponse.json(
      { ok: true, account, initialPassword: password },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/teacher/accounts POST] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể lưu tài khoản lên Supabase. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireTeacher(req);
  if (!auth.ok) return auth.res;

  let body: {
    id?: string;
    assignedGrade?: number;
    newPassword?: string;
    name?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu không hợp lệ." },
      { status: 400 }
    );
  }

  const id = (body.id || "").trim();
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Thiếu mã tài khoản cần cập nhật." },
      { status: 400 }
    );
  }

  try {
    const target = await dbFindAccountById(id);
    if (!target || target.role !== "student") {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy tài khoản học sinh." },
        { status: 404 }
      );
    }

    const patch: Partial<{
      name: string;
      password: string;
      assigned_grade: number;
      password_changed_by_student: boolean;
    }> = {};

    if (
      body.assignedGrade === 10 ||
      body.assignedGrade === 11 ||
      body.assignedGrade === 12
    ) {
      patch.assigned_grade = body.assignedGrade;
    }
    if (typeof body.name === "string" && body.name.trim()) {
      patch.name = body.name.trim();
    }
    if (typeof body.newPassword === "string") {
      const cleanPass = body.newPassword.trim();
      if (cleanPass.length < 4) {
        return NextResponse.json(
          { ok: false, error: "Mật khẩu đặt lại cần ít nhất 4 ký tự." },
          { status: 400 }
        );
      }
      patch.password = hashPassword(cleanPass);
      patch.password_changed_by_student = false;
    }

    const updated = await dbUpdateAccountById(id, patch);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Không thể cập nhật tài khoản trên Supabase." },
        { status: 500 }
      );
    }
    return NextResponse.json({
      ok: true,
      account: updated,
      ...(typeof body.newPassword === "string"
        ? { resetPassword: body.newPassword.trim() }
        : {}),
    });
  } catch (err) {
    console.error("[api/teacher/accounts PATCH] error:", err);
    return NextResponse.json(
      { ok: false, error: "Lỗi cập nhật tài khoản trên Supabase." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireTeacher(req);
  if (!auth.ok) return auth.res;

  let id = req.nextUrl.searchParams.get("id") || "";
  let email = req.nextUrl.searchParams.get("email") || "";
  if (!id && !email) {
    try {
      const body = (await req.json()) as { id?: string; email?: string };
      id = body.id || "";
      email = body.email || "";
    } catch {
      // ignore
    }
  }

  id = id.trim();
  email = email.trim().toLowerCase();

  if (!id && !email) {
    return NextResponse.json(
      { ok: false, error: "Thiếu id hoặc email học sinh cần xóa." },
      { status: 400 }
    );
  }

  try {
    const existing = id
      ? await dbFindAccountById(id)
      : await dbFindAccountByEmail(email);

    if (existing && existing.role === "teacher") {
      return NextResponse.json(
        { ok: false, error: "Không thể xóa tài khoản Giáo viên." },
        { status: 403 }
      );
    }
    if (email && email === auth.session.email.toLowerCase()) {
      return NextResponse.json(
        { ok: false, error: "Không thể tự xóa tài khoản đang đăng nhập." },
        { status: 403 }
      );
    }

    const deletedCount = await dbDeleteAccount(
      id,
      existing?.email || email || null
    );
    if (deletedCount === 0) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy tài khoản trên Supabase (có thể đã được xóa trước đó)." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, deletedCount });
  } catch (err) {
    console.error("[api/teacher/accounts DELETE] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể xóa tài khoản trên Supabase. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
