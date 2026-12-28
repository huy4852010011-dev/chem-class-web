import { NextRequest, NextResponse } from "next/server";
import {
  dbGetSharedState,
  dbSaveSharedState,
  getVerifiedServerSession,
} from "@/lib/server-supabase";

export const runtime = "nodejs";

const VALID_KEYS = new Set([
  "custom_exercises",
  "announcements",
  "lesson_links",
  "submissions",
  "attendance",
  "tuition",
]);

const TEACHER_ONLY_READ_KEYS = new Set(["attendance", "tuition"]);

export async function GET(req: NextRequest) {
  const session = await getVerifiedServerSession(req);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng đăng nhập." },
      { status: 401 }
    );
  }

  const key = (req.nextUrl.searchParams.get("key") || "").trim();
  if (!VALID_KEYS.has(key)) {
    return NextResponse.json(
      { ok: false, error: "Khóa dữ liệu không hợp lệ." },
      { status: 400 }
    );
  }

  if (TEACHER_ONLY_READ_KEYS.has(key) && session.role !== "teacher") {
    return NextResponse.json(
      { ok: false, error: "Không có quyền truy cập." },
      { status: 403 }
    );
  }

  try {
    const payload = await dbGetSharedState(key);
    if (key === "submissions" && session.role !== "teacher") {
      const list = Array.isArray(payload) ? payload : [];
      const mine = list.filter(
        (s) =>
          s &&
          typeof s === "object" &&
          String((s as { studentEmail?: string }).studentEmail || "")
            .trim()
            .toLowerCase() === session.email.toLowerCase()
      );
      return NextResponse.json({ ok: true, payload: mine });
    }
    return NextResponse.json({ ok: true, payload });
  } catch (err) {
    console.error("[api/shared-state GET] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể tải dữ liệu lớp học." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const session = await getVerifiedServerSession(req);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng đăng nhập." },
      { status: 401 }
    );
  }

  let body: {
    action?: "submit_exercise" | "set_key";
    key?: string;
    payload?: unknown;
    submission?: Record<string, unknown>;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu không hợp lệ." },
      { status: 400 }
    );
  }

  if (body.action === "submit_exercise") {
    if (!body.submission || typeof body.submission !== "object") {
      return NextResponse.json(
        { ok: false, error: "Thiếu dữ liệu bài nộp." },
        { status: 400 }
      );
    }
    try {
      const current = await dbGetSharedState<Record<string, unknown>[]>(
        "submissions"
      );
      const list = Array.isArray(current) ? current : [];
      const sanitized: Record<string, unknown> = {
        ...body.submission,
        // Always stamp identity from verified server cookie — students cannot spoof others
        id:
          typeof body.submission.id === "string" && body.submission.id
            ? body.submission.id
            : `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        studentEmail: session.email,
        studentName: session.name,
        assignedGrade: session.assignedGrade,
        submittedAt: new Date().toISOString(),
      };
      // Prevent students from self-grading
      delete sanitized.teacherEssayScore;
      delete sanitized.teacherFeedback;
      delete sanitized.gradedAt;

      const next = [sanitized, ...list].slice(0, 500);
      await dbSaveSharedState("submissions", next);
      return NextResponse.json({ ok: true, submission: sanitized });
    } catch (err) {
      console.error("[api/shared-state submit_exercise] error:", err);
      return NextResponse.json(
        { ok: false, error: "Không thể nộp bài lên đám mây." },
        { status: 500 }
      );
    }
  }

  if (body.action === "set_key") {
    if (session.role !== "teacher") {
      return NextResponse.json(
        { ok: false, error: "Chỉ Giáo viên mới được phép cập nhật dữ liệu này." },
        { status: 403 }
      );
    }
    const key = (body.key || "").trim();
    if (!VALID_KEYS.has(key)) {
      return NextResponse.json(
        { ok: false, error: "Khóa dữ liệu không hợp lệ." },
        { status: 400 }
      );
    }
    try {
      await dbSaveSharedState(key, body.payload ?? {});
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[api/shared-state set_key] error:", err);
      return NextResponse.json(
        { ok: false, error: "Không thể lưu dữ liệu lớp học lên đám mây." },
        { status: 500 }
      );
    }
  }

  return NextResponse.json(
    { ok: false, error: "Thao tác không được hỗ trợ." },
    { status: 400 }
  );
}
