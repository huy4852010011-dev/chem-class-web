"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function VirtualLabRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/app?tab=lab");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#F6F6F2] flex items-center justify-center text-sm font-bold text-[#6B675E]">
      Đang mở Phòng Thí Nghiệm Ảo...
    </div>
  );
}
