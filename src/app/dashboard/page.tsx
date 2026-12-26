"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getActiveSession } from "@/lib/auth-accounts";

export default function DashboardRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const sess = getActiveSession();
    if (!sess) {
      router.replace("/auth");
    } else if (sess.role === "teacher") {
      router.replace("/dashboard/teacher");
    } else {
      router.replace("/app");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-[#F6F6F2] flex items-center justify-center text-sm font-bold text-[#6B675E]">
      Đang chuyển hướng vào lớp học...
    </div>
  );
}
