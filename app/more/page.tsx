import Link from "next/link";
import Header from "@/components/Header";

const menuItems = [
  { href: "/daily-chat", icon: "💬", label: "일일 대화 요약" },
  { href: "/kids-education", icon: "👶", label: "어린이/교육" },
  { href: "/search", icon: "🔍", label: "검색" },
];

export default function MorePage() {
  return (
    <>
      <div className="md:hidden">
        <Header title="더보기" showSearch={false} />
      </div>
      <div className="p-4">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 bg-white rounded-xl p-4 mb-2.5 border border-[var(--border)] no-underline text-[15px] text-[var(--foreground)]"
          >
            <span className="text-2xl">{item.icon}</span>
            {item.label}
          </Link>
        ))}

        <div className="mt-4 pt-4 border-t border-[var(--border)]">
          <a
            href="mailto:aaa@gmail.com"
            className="flex items-center gap-3 bg-white rounded-xl p-4 mb-2.5 border border-[var(--border)] no-underline text-[15px] text-[var(--foreground)]"
          >
            <span className="text-2xl">✉️</span>
            문의하기
          </a>
          <div className="px-4 text-[12px] text-[var(--muted)]">
            오류 제보, 정보 수정 요청, 기타 문의사항을 보내주세요. (aaa@gmail.com)
          </div>
        </div>
      </div>
    </>
  );
}
