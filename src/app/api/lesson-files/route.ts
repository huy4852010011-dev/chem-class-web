import { NextRequest, NextResponse } from "next/server";
import {
  dbGetSharedState,
  dbSaveSharedState,
  getVerifiedServerSession,
} from "@/lib/server-supabase";

export const runtime = "nodejs";

const MAX_FILE_BYTES = Math.floor(3.2 * 1024 * 1024); // 3.2 MB (safe under Vercel 4.5 MB body limit)

type FileKind = "word" | "pdf";

interface StoredLessonFile {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  base64: string;
  uploadedAt: string;
}

interface LessonLinkMeta {
  meetLink?: string;
  meetSchedule?: string;
  wordLink?: string;
  pdfLink?: string;
  wordFileName?: string;
  wordFileSize?: number;
  wordUploadedAt?: string;
  pdfFileName?: string;
  pdfFileSize?: number;
  pdfUploadedAt?: string;
}

function getFileKey(lessonId: string, kind: FileKind): string {
  return `lesson_file:${lessonId}:${kind}`;
}

function normalizeKind(raw: string | null): FileKind | null {
  if (raw === "word" || raw === "pdf") return raw;
  return null;
}

function normalizeLessonId(raw: string | null): string | null {
  const clean = (raw || "").trim();
  if (!clean || !/^[a-zA-Z0-9_-]{2,80}$/.test(clean)) return null;
  return clean;
}

function toAsciiFallback(name: string, kind: FileKind): string {
  const ext = kind === "pdf" ? ".pdf" : name.toLowerCase().endsWith(".doc") ? ".doc" : ".docx";
  const base = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^a-zA-Z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!base) return kind === "pdf" ? "tai-lieu.pdf" : "tai-lieu.docx";
  return base.toLowerCase().endsWith(".pdf") ||
    base.toLowerCase().endsWith(".docx") ||
    base.toLowerCase().endsWith(".doc")
    ? base
    : `${base}${ext}`;
}

function resolveMimeType(fileName: string, kind: FileKind): string {
  const lower = fileName.toLowerCase();
  if (kind === "pdf" || lower.endsWith(".pdf")) return "application/pdf";
  if (lower.endsWith(".doc")) return "application/msword";
  return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
}

export async function GET(req: NextRequest) {
  const session = await getVerifiedServerSession(req);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng đăng nhập để tải tài liệu bài học." },
      { status: 401 }
    );
  }

  const lessonId = normalizeLessonId(req.nextUrl.searchParams.get("lessonId"));
  const kind = normalizeKind(req.nextUrl.searchParams.get("kind"));
  if (!lessonId || !kind) {
    return NextResponse.json(
      { ok: false, error: "Thiếu lessonId hoặc kind (word/pdf) hợp lệ." },
      { status: 400 }
    );
  }

  try {
    const stored = await dbGetSharedState<StoredLessonFile>(
      getFileKey(lessonId, kind)
    );
    if (!stored || !stored.base64 || !stored.fileName) {
      return NextResponse.json(
        { ok: false, error: "Bài học này chưa có file đính kèm." },
        { status: 404 }
      );
    }

    const bytes = Buffer.from(stored.base64, "base64");
    const asciiName = toAsciiFallback(stored.fileName, kind);
    const encodedName = encodeURIComponent(stored.fileName);

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": stored.mimeType || resolveMimeType(stored.fileName, kind),
        "Content-Length": String(bytes.byteLength),
        "Content-Disposition": `attachment; filename="${asciiName}"; filename*=UTF-8''${encodedName}`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (err) {
    console.error("[api/lesson-files GET] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể tải file từ máy chủ." },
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
  if (session.role !== "teacher") {
    return NextResponse.json(
      { ok: false, error: "Chỉ Giáo viên mới được phép tải tài liệu lên." },
      { status: 403 }
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu tải lên không hợp lệ." },
      { status: 400 }
    );
  }

  const lessonId = normalizeLessonId(String(form.get("lessonId") || ""));
  const kind = normalizeKind(String(form.get("kind") || ""));
  const file = form.get("file");

  if (!lessonId || !kind || !(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "Thiếu bài học, loại file hoặc tệp tải lên." },
      { status: 400 }
    );
  }

  const fileName = (file.name || (kind === "pdf" ? "tai-lieu.pdf" : "tai-lieu.docx")).trim();
  const lower = fileName.toLowerCase();
  if (kind === "word" && !lower.endsWith(".docx") && !lower.endsWith(".doc")) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng chọn đúng file Word (.docx hoặc .doc)." },
      { status: 400 }
    );
  }
  if (kind === "pdf" && !lower.endsWith(".pdf")) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng chọn đúng file PDF (.pdf)." },
      { status: 400 }
    );
  }

  if (file.size === 0) {
    return NextResponse.json(
      { ok: false, error: "Tệp đang rỗng, vui lòng chọn file khác." },
      { status: 400 }
    );
  }
  if (file.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        error: "File lớn hơn 3,2 MB. Thầy hãy nén nhẹ file trước khi tải lên nhé!",
      },
      { status: 413 }
    );
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadedAt = new Date().toISOString();
    const mimeType = resolveMimeType(fileName, kind);

    const payload: StoredLessonFile = {
      fileName,
      mimeType,
      sizeBytes: buffer.byteLength,
      base64: buffer.toString("base64"),
      uploadedAt,
    };

    await dbSaveSharedState(getFileKey(lessonId, kind), payload);

    // Sync lightweight file metadata into `lesson_links` so student lesson pages show the download instantly
    const existingLinks =
      (await dbGetSharedState<Record<string, LessonLinkMeta>>("lesson_links")) || {};
    const cur = existingLinks[lessonId] || {};
    existingLinks[lessonId] =
      kind === "word"
        ? {
            ...cur,
            wordFileName: fileName,
            wordFileSize: buffer.byteLength,
            wordUploadedAt: uploadedAt,
          }
        : {
            ...cur,
            pdfFileName: fileName,
            pdfFileSize: buffer.byteLength,
            pdfUploadedAt: uploadedAt,
          };
    await dbSaveSharedState("lesson_links", existingLinks);

    return NextResponse.json({
      ok: true,
      fileName,
      sizeBytes: buffer.byteLength,
      uploadedAt,
      downloadUrl: `/api/lesson-files?lessonId=${encodeURIComponent(lessonId)}&kind=${kind}`,
    });
  } catch (err) {
    console.error("[api/lesson-files POST] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể lưu file lên Supabase Cloud. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getVerifiedServerSession(req);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Vui lòng đăng nhập lại." },
      { status: 401 }
    );
  }
  if (session.role !== "teacher") {
    return NextResponse.json(
      { ok: false, error: "Chỉ Giáo viên mới được phép xóa tài liệu." },
      { status: 403 }
    );
  }

  const lessonId = normalizeLessonId(req.nextUrl.searchParams.get("lessonId"));
  const kind = normalizeKind(req.nextUrl.searchParams.get("kind"));
  if (!lessonId || !kind) {
    return NextResponse.json(
      { ok: false, error: "Thiếu lessonId hoặc kind (word/pdf) hợp lệ." },
      { status: 400 }
    );
  }

  try {
    await dbSaveSharedState(getFileKey(lessonId, kind), {});

    const existingLinks =
      (await dbGetSharedState<Record<string, LessonLinkMeta>>("lesson_links")) || {};
    const cur = { ...(existingLinks[lessonId] || {}) };
    if (kind === "word") {
      delete cur.wordFileName;
      delete cur.wordFileSize;
      delete cur.wordUploadedAt;
    } else {
      delete cur.pdfFileName;
      delete cur.pdfFileSize;
      delete cur.pdfUploadedAt;
    }
    existingLinks[lessonId] = cur;
    await dbSaveSharedState("lesson_links", existingLinks);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/lesson-files DELETE] error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể xóa file trên Cloud." },
      { status: 500 }
    );
  }
}
