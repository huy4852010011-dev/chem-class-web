import { NextRequest, NextResponse } from "next/server";
import {
  dbGetProgress,
  dbSaveProgress,
  getVerifiedServerSession,
} from "@/lib/server-supabase";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const session = await getVerifiedServerSession(req);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng đăng nhập lại." },
      { status: 401 }
    );
  }

  try {
    const state = await dbGetProgress(session.email);
    return NextResponse.json({ ok: true, state });
  } catch (err) {
    console.error("[api/student/progress GET] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể tải tiến độ học tập." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const session = await getVerifiedServerSession(req);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng đăng nhập lại." },
      { status: 401 }
    );
  }

  let body: { state?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu không hợp lệ." },
      { status: 400 }
    );
  }

  if (!body.state || typeof body.state !== "object") {
    return NextResponse.json(
      { ok: false, error: "Thiếu dữ liệu tiến độ." },
      { status: 400 }
    );
  }

  try {
    await dbSaveProgress(session.email, body.state);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/student/progress POST] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể lưu tiến độ học tập." },
      { status: 500 }
    );
  }
}
