"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", icon: "🏠", label: "홈" },
  { href: "/places", icon: "🍽️", label: "맛집" },
  { href: "/community", icon: "📋", label: "생활" },
  { href: "/notices", icon: "📢", label: "공지" },
  { href: "/more", icon: "⋯", label: "더보기" },
];

export default function BottomNav() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-[var(--border)] flex z-10 md:hidden">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`flex-1 flex flex-col items-center py-2 text-[11px] no-underline ${
            isActive(item.href)
              ? "text-[var(--primary)]"
              : "text-[var(--muted)]"
          }`}
        >
          <span className="text-xl">{item.icon}</span>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
