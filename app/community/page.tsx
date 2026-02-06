"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import FilterTabs from "@/components/FilterTabs";
import type { CommunityInfo } from "@/types";
import { COMMUNITY_CATEGORY_LABELS } from "@/types";

const tabs = [
  { key: "all", label: "전체" },
  { key: "waste-collection", label: "분리수거" },
  { key: "transportation", label: "교통" },
  { key: "parking", label: "주차" },
  { key: "facilities", label: "시설" },
  { key: "delivery", label: "택배" },
  { key: "etc", label: "기타" },
];

export default function CommunityPage() {
  const [infos, setInfos] = useState<CommunityInfo[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("/api/community")
      .then((r) => r.json())
      .then(setInfos);
  }, []);

  const filtered = filter === "all" ? infos : infos.filter((i) => i.category === filter);

  return (
    <>
      <div className="md:hidden">
        <Header title="생활정보" backHref="/" showSearch />
      </div>
      <div className="p-4">
        <FilterTabs tabs={tabs} onSelect={setFilter} />
        {filtered.map((info) => (
          <div key={info.id} className="bg-white rounded-xl p-4 mb-2.5 border border-[var(--border)]">
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#f0fdf4] text-[#16a34a] inline-block mb-2">
              {COMMUNITY_CATEGORY_LABELS[info.category]}
            </span>
            <div className="text-[15px] font-semibold mb-1">{info.title}</div>
            <div className="text-[13px] text-[var(--muted)] leading-relaxed">{info.content}</div>
            {info.details && info.details.length > 0 && (
              <ul className="mt-2 text-[13px] text-[#555] list-disc pl-4 leading-relaxed">
                {info.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
