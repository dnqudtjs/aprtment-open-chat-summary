import Link from "next/link";
import Header from "@/components/Header";
import { getDailyChats } from "@/lib/data";

const categories = [
  { href: "/places", icon: "🍽️", label: "맛집/상가" },
  { href: "/community", icon: "📋", label: "생활정보" },
  { href: "/notices", icon: "📢", label: "공지/안내" },
  { href: "/daily-chat", icon: "💬", label: "일일 요약" },
  { href: "/kids-education", icon: "👶", label: "어린이/교육" },
];

export default function Home() {
  const dailyChats = getDailyChats().slice(0, 5);

  return (
    <>
      <div className="md:hidden">
        <Header title="🏠 우리아파트 생활정보" showSearch />
      </div>
      <div className="p-4">
        <Link
          href="/search"
          className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-[var(--border)] mb-5 no-underline text-[var(--muted)]"
        >
          <span>🔍</span>
          <span className="text-[15px]">소아과, 분리수거, 맛집...</span>
        </Link>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="bg-white rounded-xl py-5 px-3 text-center border border-[var(--border)] no-underline hover:shadow-md transition-shadow"
            >
              <div className="text-[28px] mb-2">{cat.icon}</div>
              <div className="text-[13px] font-semibold text-[var(--foreground)]">
                {cat.label}
              </div>
            </Link>
          ))}
        </div>

        <h2 className="text-base font-bold mb-3">📌 최근 소식</h2>
        {dailyChats.map((daily) => (
          <Link
            key={daily.id}
            href={`/daily-chat/${daily.date}`}
            className="block bg-white rounded-xl p-4 mb-2.5 border border-[var(--border)] no-underline"
          >
            <div className="text-[13px] text-[var(--primary)] font-semibold mb-1.5">
              {daily.date}
            </div>
            <div className="text-sm text-[#555] leading-relaxed">
              {daily.summary}
            </div>
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {daily.topics.map((t) => (
                <span
                  key={t.id}
                  className="bg-[var(--primary-light)] text-[var(--primary)] text-[11px] px-2 py-0.5 rounded-full"
                >
                  {t.title}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
