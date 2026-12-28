"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Send, X, Sparkles } from "lucide-react";
import { OPEN_LUMI_EVENT } from "@/components/MobileLandingNav";

interface ChatMessage {
  id: string;
  role: "lumi" | "user";
  text: string;
}

export function LumiAssistant() {
  const pathname = usePathname();
  const isInApp = pathname.startsWith("/app");
  const [open, setOpen] = useState(false);
  const [grade, setGrade] = useState(10);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_LUMI_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_LUMI_EVENT, onOpen);
  }, []);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "lumi",
      text: "Xin chào! Mình là Lumi — người bạn đồng hành hóa học của bạn. Hãy hỏi mình về nguyên tố, công thức hoặc nhập phương trình (VD: Al + O2 -> Al2O3) để cùng giải thích nhé!",
    },
  ]);

  const sendMessage = async (textToSend?: string) => {
    const content = (textToSend ?? input).trim();
    if (!content || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: content,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/lumi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content, grade }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `l-${Date.now()}`,
          role: "lumi",
          text: data.reply || data.error || "Lumi chưa thể phản hồi lúc này.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `l-${Date.now()}`,
          role: "lumi",
          text: "Không thể kết nối tới máy chủ Lumi. Vui lòng thử lại sau.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`fixed right-3.5 sm:right-5 ${
        open ? "z-50" : "z-[25]"
      } ${
        isInApp ? "bottom-[76px] lg:bottom-5" : "hidden sm:block bottom-5"
      }`}
    >
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Mở trợ lý hóa học Lumi"
          className="group flex items-center gap-2 pl-2.5 pr-3 sm:pl-3.5 sm:pr-4 py-2 sm:py-2.5 rounded-full bg-[#1C1526]/95 border border-[#B49AE8]/45 shadow-[0_0_24px_rgba(180,154,232,0.28)] hover:border-[#FFC48C] transition-all cursor-pointer"
        >
          <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-[#7656C8] via-[#B49AE8] to-[#FFC48C]">
            <Sparkles className="w-3.5 h-3.5 text-[#09070D]" />
          </span>
          <span className="text-[11px] sm:text-xs font-medium text-[#F5EFE2] tracking-wide">
            Lumi AI
          </span>
        </button>
      ) : (
        <div className="w-[calc(100vw-28px)] max-w-[390px] h-[min(500px,72vh)] rounded-3xl bg-[#15101D]/96 backdrop-blur-xl border border-[#DCC8FF]/25 shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-5 py-4 bg-[#1C1526] border-b border-[#DCC8FF]/12 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#7656C8] via-[#B49AE8] to-[#FFC48C] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#09070D]" />
              </span>
              <div>
                <div className="text-sm font-semibold text-[#F5EFE2]">
                  Lumi – Chemistry Companion
                </div>
                <div className="text-[11px] text-[#B8AEC9]">
                  Giải thích theo trình độ Lớp {grade}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-full text-[#B8AEC9] hover:text-[#F5EFE2] cursor-pointer"
              aria-label="Đóng Lumi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Grade selector */}
          <div className="px-4 py-2 bg-[#0E0B13] border-b border-[#DCC8FF]/10 flex items-center gap-1.5 overflow-x-auto">
            <span className="text-[11px] text-[#B8AEC9] mr-1">Trình độ:</span>
            {[8, 9, 10, 11, 12].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGrade(g)}
                className={`px-2.5 py-0.5 rounded-full text-[11px] cursor-pointer ${
                  grade === g
                    ? "bg-[#B49AE8] text-[#09070D] font-semibold"
                    : "text-[#B8AEC9] hover:text-[#F5EFE2]"
                }`}
              >
                Lớp {g}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs sm:text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl whitespace-pre-line leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#7656C8] text-[#F5EFE2] rounded-br-sm"
                      : "bg-[#0E0B13] border border-[#DCC8FF]/15 text-[#F5EFE2]/90 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-xs text-[#B49AE8] animate-pulse">
                Lumi đang suy nghĩ...
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto">
            {["Fe + O2 -> Fe3O4", "Nguyên tố Magnesium", "Carbon"].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="px-2.5 py-1 rounded-full bg-[#0E0B13] border border-[#DCC8FF]/15 text-[11px] text-[#DCC8FF] whitespace-nowrap hover:border-[#FFC48C] cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-[#0E0B13] border-t border-[#DCC8FF]/12 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi Lumi về hóa học..."
              className="flex-1 px-3.5 py-2 rounded-full bg-[#15101D] border border-[#DCC8FF]/15 text-xs sm:text-sm text-[#F5EFE2] placeholder:text-[#B8AEC9]/50 focus:outline-none focus:border-[#B49AE8]"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2.5 rounded-full bg-[#B49AE8] text-[#09070D] hover:brightness-110 disabled:opacity-40 cursor-pointer"
              aria-label="Gửi câu hỏi"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
