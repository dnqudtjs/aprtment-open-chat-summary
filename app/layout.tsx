import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import Link from "next/link";

export const metadata: Metadata = {
  title: "우리아파트 생활정보",
  description: "아파트 오픈채팅방 요약 - 맛집, 생활정보, 공지, 일일요약",
};

const desktopNav = [
  { href: "/places", label: "맛집/상가" },
  { href: "/community", label: "생활정보" },
  { href: "/notices", label: "공지/안내" },
  { href: "/daily-chat", label: "일일 요약" },
  { href: "/kids-education", label: "어린이/교육" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {/* 데스크톱 헤더 */}
        <header className="hidden md:flex bg-white border-b border-[var(--border)] px-6 py-3 items-center gap-6 sticky top-0 z-10">
          <Link href="/" className="text-lg font-bold no-underline text-[var(--foreground)]">
            🏠 우리아파트
          </Link>
          <nav className="flex gap-4">
            {desktopNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[#666] no-underline hover:text-[var(--primary)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto">
            <Link href="/search" className="text-xl no-underline">🔍</Link>
          </div>
        </header>

        <main className="max-w-[480px] mx-auto min-h-screen pb-16 md:pb-0 md:max-w-4xl">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
