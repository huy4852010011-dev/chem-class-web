import { NextRequest, NextResponse } from "next/server";
import { balanceChemicalEquation } from "@/lib/chemistry";
import { ELEMENTS } from "@/data/elements";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message: string = String(body?.message || "").trim();
    const grade: number = Number(body?.grade || 10);

    if (!message) {
      return NextResponse.json(
        { error: "Vui lòng nhập câu hỏi hóa học." },
        { status: 400 }
      );
    }

    const apiUrl = process.env.LUMI_API_URL;
    const apiKey = process.env.LUMI_API_KEY;
    const model = process.env.LUMI_MODEL || "gemini-2.0-flash";

    // If a real LLM backend is configured via environment variables, call it securely server-side
    if (apiUrl && apiKey) {
      const upstream = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: "system",
              content: `Bạn là Lumi, trợ lý học tập hóa học dịu dàng và chính xác của nền tảng Bloomistry. Hãy giải thích kiến thức hóa học bằng tiếng Việt chuẩn xác, phù hợp với học sinh lớp ${grade}, luôn nêu rõ bản chất và các bước suy luận thay vì chỉ đưa đáp án.`,
            },
            { role: "user", content: message },
          ],
        }),
      });

      if (upstream.ok) {
        const data = await upstream.json();
        const reply =
          data?.choices?.[0]?.message?.content ||
          "Lumi đã nhận được câu hỏi nhưng chưa thể đọc phản hồi từ máy chủ AI.";
        return NextResponse.json({ reply, mode: "live-ai" });
      }
    }

    // Transparent offline chemistry helper when LUMI_API_URL / LUMI_API_KEY are not configured
    if (message.includes("->") || message.includes("=")) {
      const bal = balanceChemicalEquation(message);
      if (bal.ok && bal.balanced) {
        return NextResponse.json({
          mode: "offline-guide",
          reply: `Kết quả cân bằng phương trình:\n${bal.balanced}\n\n${bal.steps?.join(
            "\n"
          )}\n\n(Lưu ý: Lumi đang chạy ở chế độ tra cứu cục bộ vì chưa cấu hình LUMI_API_URL & LUMI_API_KEY trong .env.local.)`,
        });
      }
    }

    const matchedElement = ELEMENTS.find(
      (el) =>
        message.toLowerCase().includes(el.nameEn.toLowerCase()) ||
        message.toLowerCase().includes(el.nameVi.toLowerCase()) ||
        new RegExp(`\\b${el.symbol}\\b`).test(message)
    );

    if (matchedElement) {
      return NextResponse.json({
        mode: "offline-guide",
        reply: `Thông tin về nguyên tố ${matchedElement.nameVi} (${matchedElement.symbol}, Z = ${matchedElement.number}):\n• Nguyên tử khối: ${matchedElement.atomicMass} amu\n• Cấu hình electron: ${matchedElement.electronConfig}\n• Tính chất: ${matchedElement.properties[0]}\n• Điều thú vị: ${matchedElement.funFact}\n\n(Chế độ tra cứu cục bộ — cấu hình LUMI_API_URL & LUMI_API_KEY trong .env.local để kích hoạt trợ lý AI hội thoại đầy đủ.)`,
      });
    }

    return NextResponse.json({
      mode: "offline-guide",
      reply: `Chào bạn học sinh lớp ${grade}! Hiện tại Lumi đang chạy ở chế độ hướng dẫn cục bộ (chưa kết nối khóa API AI trong .env.local).\n\nBạn có thể:\n• Nhập một phương trình hóa học (ví dụ: Fe + O2 -> Fe3O4) để Lumi cân bằng và giải thích từng bước.\n• Hỏi về bất kỳ nguyên tố nào (ví dụ: Carbon, Magnesium, Cu, Au) để xem cấu hình electron và ứng dụng.\n• Cấu hình LUMI_API_URL và LUMI_API_KEY trong .env.local để mở khóa hội thoại AI trực tuyến.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Đã xảy ra lỗi khi xử lý yêu cầu tới Lumi." },
      { status: 500 }
    );
  }
}
