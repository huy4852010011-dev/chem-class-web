"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LegacyLoginRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/auth");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#F6F6F2] flex items-center justify-center text-sm font-bold text-[#6B675E]">
      Đang chuyển sang trang Đăng nhập...
    </div>
  );
}
