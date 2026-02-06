"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FilterTabs from "@/components/FilterTabs";
import type { KidsEducation } from "@/types";
import { KIDS_CATEGORY_LABELS } from "@/types";

const tabs = [
  { key: "all", label: "전체" },
  { key: "daycare", label: "어린이집" },
  { key: "academy", label: "학원" },
  { key: "school", label: "학교" },
  { key: "playground", label: "놀이터" },
];

export default function KidsEducationPage() {
  const [items, setItems] = useState<KidsEducation[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/api/kids-education")
      .then((r) => r.json())
      .then(setItems);
  }, []);

  const filtered = filter === "all" ? items : items.filter((i) => i.category === filter);

  return (
    <>
      <div className="md:hidden">
        <Header title="어린이/교육" backHref="/" showSearch />
      </div>
      <div className="p-4">
        <FilterTabs tabs={tabs} onSelect={setFilter} />
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={`/kids-education/${item.id}`}
            className="block bg-white rounded-xl p-4 mb-2.5 border border-[var(--border)] no-underline"
          >
            <div className="flex justify-between items-start mb-1.5">
              <span className="text-[15px] font-semibold text-[var(--foreground)]">{item.name}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#f3f4f6] text-[#666]">
                {KIDS_CATEGORY_LABELS[item.category]}
              </span>
            </div>
            <div className="text-[13px] text-[var(--muted)] mb-1.5">
              <span className="text-[var(--positive)]">👍 {item.rating?.positive ?? 0}</span>
              &nbsp;&nbsp;
              <span className="text-[var(--negative)]">👎 {item.rating?.negative ?? 0}</span>
            </div>
            {item.comments[0] && (
              <div className="text-[13px] text-[var(--muted)] leading-relaxed">
                &ldquo;{item.comments[0].content}&rdquo;
              </div>
            )}
          </Link>
        ))}
      </div>
    </>
  );
}
