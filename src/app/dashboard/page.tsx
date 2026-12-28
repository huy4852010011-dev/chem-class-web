"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { verifySessionWithServer } from "@/lib/auth-accounts";

export default function DashboardRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    let active = true;
    void (async () => {
      const { account } = await verifySessionWithServer();
      if (!active) return;
      if (!account) {
        router.replace("/auth");
      } else if (account.role === "teacher") {
        router.replace("/dashboard/teacher");
      } else {
        router.replace("/app");
      }
    })();
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="min-h-screen bg-[#F6F6F2] flex items-center justify-center text-sm font-bold text-[#6B675E]">
      Đang xác thực phiên đăng nhập...
    </div>
  );
}
