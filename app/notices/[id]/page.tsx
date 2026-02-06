import Header from "@/components/Header";
import { getNotices, getNoticeById } from "@/lib/data";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getNotices().map((n) => ({ id: n.id }));
}

export default async function NoticeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const notice = getNoticeById(id);
  if (!notice) notFound();

  return (
    <>
      <div className="md:hidden">
        <Header title="공지 상세" backHref="/notices" showSearch={false} />
      </div>
      <div className="p-4">
        <div className="bg-white rounded-xl p-5 mb-4 border border-[var(--border)]">
          {notice.source && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#fef3c7] text-[#b45309] inline-block mb-2">
              {notice.source}
            </span>
          )}
          <h2 className="text-xl font-bold mb-2">{notice.title}</h2>
          <div className="text-[12px] text-[var(--muted)] mb-4">{notice.date}</div>
          <div className="text-sm text-[#555] leading-relaxed whitespace-pre-wrap">
            {notice.content}
          </div>
        </div>

        {notice.relatedComments && notice.relatedComments.length > 0 && (
          <>
            <h3 className="text-base font-bold mb-3">관련 주민 대화</h3>
            {notice.relatedComments.map((c) => (
              <div key={c.id} className="bg-white rounded-xl p-4 mb-2 border border-[var(--border)]">
                <span className="text-[13px] font-semibold">{c.author}</span>
                <span className="text-[12px] text-[var(--muted)]"> · {c.date}</span>
                <div className="text-sm text-[#555] leading-relaxed mt-1">{c.content}</div>
              </div>
            ))}
          </>
        )}
      </div>
    </>
  );
}
