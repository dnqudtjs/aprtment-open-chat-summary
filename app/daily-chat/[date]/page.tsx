import Header from "@/components/Header";
import { getDailyChats, getDailyChatByDate } from "@/lib/data";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getDailyChats().map((d) => ({ date: d.date }));
}

export default async function DailyChatDetailPage({ params }: { params: Promise<{ date: string }> }) {
  const { date } = await params;
  const daily = getDailyChatByDate(date);
  if (!daily) notFound();

  return (
    <>
      <div className="md:hidden">
        <Header title={daily.date} backHref="/daily-chat" showSearch={false} />
      </div>
      <div className="p-4">
        {/* 오늘의 요약 */}
        <div className="bg-[var(--primary-light)] rounded-xl p-4 mb-4 border border-[#bfdbfe]">
          <div className="text-[15px] font-semibold mb-1">📝 오늘의 요약</div>
          <div className="text-[13px] text-[var(--muted)] leading-relaxed">{daily.summary}</div>
        </div>

        {/* 주제별 */}
        {daily.topics.map((topic) => (
          <div key={topic.id} className="bg-white rounded-xl p-4 mb-2.5 border border-[var(--border)]">
            <div className="text-[15px] font-semibold mb-1">{topic.title}</div>
            {topic.category && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#f3f4f6] text-[#666] inline-block mb-2">
                {topic.category}
              </span>
            )}
            <div className="text-sm text-[#555] leading-relaxed mb-2.5">{topic.summary}</div>
            {topic.messages.map((msg) => (
              <div key={msg.id} className="py-1.5 border-t border-[#f5f5f5] text-[13px]">
                <span className="font-semibold text-[var(--primary)]">{msg.author}</span>
                {msg.time && <span className="text-[11px] text-[#bbb] ml-1">{msg.time}</span>}
                <div className="text-[#555] mt-0.5">{msg.content}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
