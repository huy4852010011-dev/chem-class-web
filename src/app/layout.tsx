import type { Metadata } from "next";
import "./globals.css";
import { BloomistryProvider } from "@/lib/store";
import { Navbar } from "@/components/Navbar";
import { MobileLandingNav } from "@/components/MobileLandingNav";
import { Footer } from "@/components/Footer";
import { LumiAssistant } from "@/components/LumiAssistant";

export const metadata: Metadata = {
  title: "LỚP HÓA THẦY HUY • CHEMISTRY CLASS",
  description:
    "Học Hóa nhẹ nhàng, hiểu sâu, điểm chạm đỉnh. Lộ trình Hóa học 10–11–12 tinh gọn, mô phỏng thí nghiệm 3D trực quan và luyện thi THPT Quốc Gia cùng Thầy Huy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@400;500;700&family=Nunito:wght@400;600;700;800&family=Patrick+Hand&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F7F9FF] text-[#1B234A] antialiased">
        <BloomistryProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileLandingNav />
          <LumiAssistant />
        </BloomistryProvider>
      </body>
    </html>
  );
}
