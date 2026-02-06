import Header from "@/components/Header";
import { getKidsEducations, getKidsEducationById } from "@/lib/data";
import { KIDS_CATEGORY_LABELS } from "@/types";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getKidsEducations().map((k) => ({ id: k.id }));
}

export default async function KidsEducationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = getKidsEducationById(id);
  if (!item) notFound();

  return (
    <>
      <div className="md:hidden">
        <Header title={item.name} backHref="/kids-education" showSearch={false} />
      </div>
      <div className="p-4">
        <div className="bg-white rounded-xl p-5 mb-4 border border-[var(--border)]">
          <h2 className="text-xl font-bold mb-2">{item.name}</h2>
          <div className="text-[13px] text-[var(--muted)] mb-1">
            📍 {KIDS_CATEGORY_LABELS[item.category]}
            {item.address && ` · ${item.address}`}
          </div>
          {item.phone && (
            <div className="text-[13px] text-[var(--muted)] mb-1">📞 {item.phone}</div>
          )}
          <div className="flex gap-4 mt-3">
            <span className="text-sm font-semibold text-[var(--positive)]">
              👍 {item.rating?.positive ?? 0} 추천
            </span>
            <span className="text-sm font-semibold text-[var(--negative)]">
              👎 {item.rating?.negative ?? 0} 비추천
            </span>
          </div>
        </div>

        <h3 className="text-base font-bold mb-3">주민 의견</h3>
        {item.comments.map((c) => (
          <div key={c.id} className="bg-white rounded-xl p-4 mb-2 border border-[var(--border)]">
            <div className="flex justify-between items-center mb-1.5">
              <span>
                <span className="text-[13px] font-semibold">{c.author}</span>
                <span className="text-[12px] text-[var(--muted)]"> · {c.date}</span>
              </span>
              <span
                className={`text-[12px] px-1.5 py-0.5 rounded ${
                  c.sentiment === "positive"
                    ? "bg-[var(--primary-light)] text-[var(--positive)]"
                    : c.sentiment === "negative"
                    ? "bg-[#fef2f2] text-[var(--negative)]"
                    : "bg-[#f3f4f6] text-[#666]"
                }`}
              >
                {c.sentiment === "positive" ? "👍 추천" : c.sentiment === "negative" ? "👎 비추천" : "💬"}
              </span>
            </div>
            <div className="text-sm text-[#555] leading-relaxed">{c.content}</div>
          </div>
        ))}
      </div>
    </>
  );
}
