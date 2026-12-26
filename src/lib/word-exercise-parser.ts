import type {
  EssayQuestion,
  LessonExerciseSet,
  McqQuestion,
  ShortAnswerQuestion,
  TrueFalseQuestion,
  TrueFalseStatement,
} from "./exercise-store";

type SectionMode = "auto" | "mcq" | "tf" | "short" | "essay";

export const SAMPLE_WORD_TEMPLATE_TEXT = `PHẦN I. TRẮC NGHIỆM
Câu 1: Hạt nhân nguyên tử được cấu tạo từ những loại hạt nào?
A. Proton và electron.
*B. Proton và neutron.
C. Neutron và electron.
D. Chỉ có proton.
Giải thích: Hạt nhân gồm proton (+) và neutron (0), còn electron (-) ở lớp vỏ.

Câu 2: Trong nguyên tử trung hòa điện, số hạt proton luôn bằng số hạt nào?
A. Neutron.
B. Tổng proton và neutron.
*C. Electron.
D. Số khối.
Đáp án: C

PHẦN II. ĐÚNG SAI
Câu 1: Cho nguyên tử Magnesium (Mg) có Z = 12 và N = 12. Xét các phát biểu sau:
a) Số electron của nguyên tử Mg là 12. (Đ)
b) Tổng số hạt cơ bản trong nguyên tử Mg là 24. (S)
c) Hạt nhân nguyên tử Mg mang điện tích dương. (Đ)
d) Khối lượng electron chiếm phần lớn khối lượng nguyên tử. (S)
Giải thích: Tổng số hạt cơ bản = 12 + 12 + 12 = 36 hạt.

PHẦN III. TRẢ LỜI NGẮN
Câu 1: Nguyên tử nguyên tố X có 15 proton và 16 neutron. Tính tổng số hạt cơ bản trong X.
Đáp án: 46
Giải thích: S = 2p + n = 2*15 + 16 = 46.

PHẦN IV. TỰ LUẬN
Câu 1: Tổng số hạt cơ bản trong nguyên tử nguyên tố R là 40, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 12. Tìm số hạt p, n, e của R.
Hướng dẫn chấm: Lập hệ 2Z + N = 40 và 2Z - N = 12 => Z = p = e = 13, N = 14 (Aluminium - Al).`;

function detectSectionHeader(line: string): SectionMode | null {
  const up = line
    .normalize("NFC")
    .toUpperCase()
    .replace(/\s+/g, " ")
    .trim();

  if (
    /^(PHẦN\s*(I|1)\b|I\.\s*|1\.\s*).*TRẮC\s*NGHIỆM/.test(up) ||
    /^TRẮC\s*NGHIỆM/.test(up)
  ) {
    return "mcq";
  }
  if (
    /^(PHẦN\s*(II|2)\b|II\.\s*|2\.\s*).*(ĐÚNG\s*[/\-–]?\s*SAI)/.test(up) ||
    /^ĐÚNG\s*[/\-–]?\s*SAI/.test(up)
  ) {
    return "tf";
  }
  if (
    /^(PHẦN\s*(III|3)\b|III\.\s*|3\.\s*).*TRẢ\s*LỜI\s*NGẮN/.test(up) ||
    /^TRẢ\s*LỜI\s*NGẮN/.test(up)
  ) {
    return "short";
  }
  if (
    /^(PHẦN\s*(IV|4)\b|IV\.\s*|4\.\s*).*TỰ\s*LUẬN/.test(up) ||
    /^TỰ\s*LUẬN/.test(up)
  ) {
    return "essay";
  }
  return null;
}

export function parseExerciseText(
  rawText: string,
  lessonId: string,
  title: string
): LessonExerciseSet {
  const lines = rawText
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  let mode: SectionMode = "auto";
  const blocks: { mode: SectionMode; lines: string[] }[] = [];
  let currentBlock: { mode: SectionMode; lines: string[] } | null = null;

  for (const line of lines) {
    const header = detectSectionHeader(line);
    if (header) {
      if (currentBlock && currentBlock.lines.length > 0) {
        blocks.push(currentBlock);
        currentBlock = null;
      }
      mode = header;
      continue;
    }

    if (/^(Câu|Bài)\s*\d+\s*[:.)\-–]/i.test(line)) {
      if (currentBlock && currentBlock.lines.length > 0) {
        blocks.push(currentBlock);
      }
      currentBlock = { mode, lines: [line] };
    } else if (currentBlock) {
      currentBlock.lines.push(line);
    }
  }
  if (currentBlock && currentBlock.lines.length > 0) {
    blocks.push(currentBlock);
  }

  const mcq: McqQuestion[] = [];
  const trueFalse: TrueFalseQuestion[] = [];
  const shortAnswer: ShortAnswerQuestion[] = [];
  const essay: EssayQuestion[] = [];

  blocks.forEach((blk, idx) => {
    const joined = blk.lines.join("\n");
    const hasMcqOptions =
      /(?:^|\n)\s*\*?[A-D]\s*[.)]/m.test(joined) &&
      /(?:^|\n)\s*\*?B\s*[.)]/m.test(joined);
    const hasTfStatements =
      /(?:^|\n)\s*[a-d]\s*[.)]/m.test(joined) &&
      /(?:^|\n)\s*b\s*[.)]/m.test(joined);
    const hasShortAnswerKey = /(?:Đáp\s*án|Kết\s*quả|Đáp\s*số)\s*[:\-]/i.test(
      joined
    );

    let kind: Exclude<SectionMode, "auto"> =
      blk.mode === "auto"
        ? hasMcqOptions
          ? "mcq"
          : hasTfStatements
          ? "tf"
          : hasShortAnswerKey
          ? "short"
          : "essay"
        : blk.mode;

    // Smart override if teacher forgot to switch header
    if (kind !== "mcq" && hasMcqOptions) kind = "mcq";
    if (kind !== "tf" && hasTfStatements && !hasMcqOptions) kind = "tf";

    // Strip leading "Câu X:"
    const firstLineClean = blk.lines[0].replace(
      /^(Câu|Bài)\s*\d+\s*[:.)\-–]\s*/i,
      ""
    );

    // Extract optional explanation / rubric
    let explanation = "";
    const filteredLines: string[] = [];
    for (let i = 1; i < blk.lines.length; i++) {
      const l = blk.lines[i];
      const expMatch = l.match(
        /^(?:Giải\s*thích|Hướng\s*dẫn(?:\s*chấm)?|Gợi\s*ý|Lời\s*giải)\s*[:\-]\s*(.*)$/i
      );
      if (expMatch) {
        explanation = expMatch[1].trim();
      } else {
        filteredLines.push(l);
      }
    }

    if (kind === "mcq") {
      const promptParts: string[] = [firstLineClean];
      const opts: string[] = ["", "", "", ""];
      let correctIndex = 0;

      for (const l of filteredLines) {
        const ansMatch = l.match(/^Đáp\s*án\s*[:\-]\s*([A-D])/i);
        if (ansMatch) {
          correctIndex = ansMatch[1].toUpperCase().charCodeAt(0) - 65;
          continue;
        }
        const optMatch = l.match(/^(\*?)\s*([A-D])\s*[.)]\s*(.+)$/);
        if (optMatch) {
          const isStar = optMatch[1] === "*";
          const oIdx = optMatch[2].toUpperCase().charCodeAt(0) - 65;
          let text = optMatch[3].trim();
          if (/\(\s*(?:Đúng|Đ|x|\*)\s*\)$/i.test(text)) {
            correctIndex = oIdx;
            text = text.replace(/\(\s*(?:Đúng|Đ|x|\*)\s*\)$/i, "").trim();
          }
          if (isStar) correctIndex = oIdx;
          opts[oIdx] = text;
        } else if (!opts[0]) {
          promptParts.push(l);
        }
      }

      mcq.push({
        id: `word-mcq-${idx + 1}`,
        question: promptParts.join(" ").trim(),
        options: [
          opts[0] || "Phương án A",
          opts[1] || "Phương án B",
          opts[2] || "Phương án C",
          opts[3] || "Phương án D",
        ],
        correctIndex: Math.min(3, Math.max(0, correctIndex)),
        explanation: explanation || undefined,
      });
    } else if (kind === "tf") {
      const promptParts: string[] = [firstLineClean];
      const statements: TrueFalseStatement[] = [];
      const keyMap: Record<string, boolean> = {};

      for (const l of filteredLines) {
        const ansLine = l.match(/^Đáp\s*án\s*[:\-]\s*(.+)$/i);
        if (ansLine) {
          const pairs = ansLine[1].matchAll(/([a-d])\s*[:\-]?\s*(Đúng|Sai|Đ|S|T|F)/gi);
          for (const m of pairs) {
            const k = m[1].toLowerCase();
            const val = m[2].toUpperCase();
            keyMap[k] = val === "Đ" || val === "ĐÚNG" || val === "T";
          }
          continue;
        }
        const stMatch = l.match(/^([a-d])\s*[.)]\s*(.+)$/i);
        if (stMatch) {
          const k = stMatch[1].toLowerCase() as "a" | "b" | "c" | "d";
          let text = stMatch[2].trim();
          let isTrue = true;
          const tag = text.match(/\(\s*(Đúng|Sai|Đ|S|T|F)\s*\)\s*$/i);
          if (tag) {
            const v = tag[1].toUpperCase();
            isTrue = v === "Đ" || v === "ĐÚNG" || v === "T";
            text = text.replace(/\(\s*(Đúng|Sai|Đ|S|T|F)\s*\)\s*$/i, "").trim();
          }
          statements.push({ key: k, text, isTrue });
        } else if (statements.length === 0) {
          promptParts.push(l);
        }
      }

      const finalStatements: TrueFalseStatement[] = (
        ["a", "b", "c", "d"] as const
      ).map((k) => {
        const found = statements.find((s) => s.key === k);
        return {
          key: k,
          text: found?.text || `Phát biểu ${k})`,
          isTrue: k in keyMap ? keyMap[k] : found?.isTrue ?? true,
        };
      });

      trueFalse.push({
        id: `word-tf-${idx + 1}`,
        prompt: promptParts.join(" ").trim(),
        statements: finalStatements,
        explanation: explanation || undefined,
      });
    } else if (kind === "short") {
      const promptParts: string[] = [firstLineClean];
      let correctAnswer = "";

      for (const l of filteredLines) {
        const ansMatch = l.match(
          /^(?:Đáp\s*án|Kết\s*quả|Đáp\s*số)\s*[:\-]\s*(.+)$/i
        );
        if (ansMatch) {
          correctAnswer = ansMatch[1].trim();
        } else {
          promptParts.push(l);
        }
      }

      shortAnswer.push({
        id: `word-sa-${idx + 1}`,
        question: promptParts.join(" ").trim(),
        correctAnswer: correctAnswer || "0",
        explanation: explanation || undefined,
      });
    } else {
      const promptParts: string[] = [firstLineClean, ...filteredLines];
      essay.push({
        id: `word-es-${idx + 1}`,
        question: promptParts.join("\n").trim(),
        maxPoints: 2,
        rubric: explanation || undefined,
      });
    }
  });

  return {
    lessonId,
    title,
    updatedAt: new Date().toISOString(),
    mcq,
    trueFalse,
    shortAnswer,
    essay,
  };
}

export async function parseWordFileToExerciseSet(
  file: File,
  lessonId: string,
  title: string
): Promise<{ set: LessonExerciseSet; rawText: string }> {
  let rawText = "";

  if (file.name.toLowerCase().endsWith(".docx")) {
    const mammoth = await import("mammoth");
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    rawText = result.value || "";
  } else {
    rawText = await file.text();
  }

  const set = parseExerciseText(rawText, lessonId, title);
  return { set, rawText };
}
