"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FilterTabs from "@/components/FilterTabs";
import type { Place } from "@/types";
import { PLACE_CATEGORY_LABELS } from "@/types";

const tabs = [
  { key: "all", label: "전체" },
  { key: "restaurant", label: "식당/카페" },
  { key: "hospital", label: "병원" },
  { key: "fitness", label: "헬스장" },
  { key: "etc", label: "기타" },
];

export default function PlacesPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/api/places")
      .then((r) => r.json())
      .then(setPlaces);
  }, []);

  const filtered = filter === "all" ? places : places.filter((p) => p.category === filter);

  return (
    <>
      <div className="md:hidden">
        <Header title="맛집/상가" backHref="/" showSearch />
      </div>
      <div className="p-4">
        <FilterTabs tabs={tabs} onSelect={setFilter} />
        {filtered.map((place) => (
          <Link
            key={place.id}
            href={`/places/${place.id}`}
            className="block bg-white rounded-xl p-4 mb-2.5 border border-[var(--border)] no-underline"
          >
            <div className="flex justify-between items-start mb-1.5">
              <span className="text-[15px] font-semibold text-[var(--foreground)]">{place.name}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#f3f4f6] text-[#666]">
                {PLACE_CATEGORY_LABELS[place.category]}
              </span>
            </div>
            <div className="text-[13px] text-[var(--muted)] mb-1.5">
              <span className="text-[var(--positive)]">👍 {place.rating?.positive ?? 0}</span>
              &nbsp;&nbsp;
              <span className="text-[var(--negative)]">👎 {place.rating?.negative ?? 0}</span>
            </div>
            {place.comments[0] && (
              <div className="text-[13px] text-[var(--muted)] leading-relaxed">
                &ldquo;{place.comments[0].content}&rdquo;
              </div>
            )}
          </Link>
        ))}
      </div>
    </>
  );
}
