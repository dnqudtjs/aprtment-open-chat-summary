import Link from "next/link";
import Header from "@/components/Header";
import { getDailyChats } from "@/lib/data";

export default function DailyChatPage() {
  const dailyChats = getDailyChats();

  return (
    <>
      <div className="md:hidden">
        <Header title="일일 대화 요약" backHref="/" showSearch />
      </div>
      <div className="p-4">
        {dailyChats.map((daily) => (
          <Link
            key={daily.id}
            href={`/daily-chat/${daily.date}`}
            className="block bg-white rounded-xl p-4 mb-2.5 border border-[var(--border)] no-underline"
          >
            <div className="text-[13px] text-[var(--primary)] font-semibold mb-1.5">
              {daily.date}
            </div>
            <div className="text-sm text-[#555] leading-relaxed">{daily.summary}</div>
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
