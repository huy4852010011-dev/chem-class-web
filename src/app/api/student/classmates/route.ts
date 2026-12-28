import { NextRequest, NextResponse } from "next/server";
import {
  dbListAllProgress,
  dbListPublicAccounts,
  getVerifiedServerSession,
} from "@/lib/server-supabase";

export const runtime = "nodejs";

/**
 * Returns non-sensitive classmate summary only (NO emails, NO passwords).
 */
export async function GET(req: NextRequest) {
  const session = await getVerifiedServerSession(req);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng đăng nhập." },
      { status: 401 }
    );
  }

  try {
    const [accounts, progressMap] = await Promise.all([
      dbListPublicAccounts(),
      dbListAllProgress(),
    ]);

    const classmates = accounts
      .filter(
        (a) =>
          a.role === "student" &&
          a.email.toLowerCase() !== session.email.toLowerCase()
      )
      .map((a) => {
        const prog = progressMap[a.email.toLowerCase()] || {};
        const doneIds = Array.isArray(prog.doneLessonIds)
          ? prog.doneLessonIds
          : [];
        const xp = typeof prog.xp === "number" ? prog.xp : 0;
        const avatarUrl =
          typeof prog.avatarUrl === "string"
            ? prog.avatarUrl
            : "/images/sidebar/avatar.png";
        const handle =
          a.email
            .split("@")[0]
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "") || a.id.slice(-6);
        return {
          id: a.id,
          name: a.name,
          assignedGrade: a.assignedGrade,
          xp,
          doneCount: doneIds.length,
          avatarUrl,
          handle,
        };
      });

    return NextResponse.json({ ok: true, classmates });
  } catch (err) {
    console.error("[api/student/classmates GET] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể tải danh sách bạn học." },
      { status: 500 }
    );
  }
}
