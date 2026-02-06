import Header from "@/components/Header";
import { getPlaces, getPlaceById } from "@/lib/data";
import { PLACE_CATEGORY_LABELS } from "@/types";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getPlaces().map((p) => ({ id: p.id }));
}

export default async function PlaceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const place = getPlaceById(id);
  if (!place) notFound();

  return (
    <>
      <div className="md:hidden">
        <Header title={place.name} backHref="/places" showSearch={false} />
      </div>
      <div className="p-4">
        <div className="bg-white rounded-xl p-5 mb-4 border border-[var(--border)]">
          <h2 className="text-xl font-bold mb-2">{place.name}</h2>
          <div className="text-[13px] text-[var(--muted)] mb-1">
            📍 {PLACE_CATEGORY_LABELS[place.category]}
            {place.address && ` · ${place.address}`}
          </div>
          {place.phone && (
            <div className="text-[13px] text-[var(--muted)] mb-1">📞 {place.phone}</div>
          )}
          <div className="flex gap-4 mt-3">
            <span className="text-sm font-semibold text-[var(--positive)]">
              👍 {place.rating?.positive ?? 0} 추천
            </span>
            <span className="text-sm font-semibold text-[var(--negative)]">
              👎 {place.rating?.negative ?? 0} 비추천
            </span>
          </div>
        </div>

        <h3 className="text-base font-bold mb-3">주민 의견</h3>
        {place.comments.map((c) => (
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
