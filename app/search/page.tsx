"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FilterTabs from "@/components/FilterTabs";
import type { SearchResult } from "@/lib/data";

const tabs = [
  { key: "all", label: "전체" },
  { key: "place", label: "맛집/상가" },
  { key: "community", label: "생활정보" },
  { key: "notice", label: "공지" },
  { key: "daily", label: "일일요약" },
  { key: "kids", label: "교육" },
];

const typeLabels: Record<string, string> = {
  place: "🍽️ 맛집/상가",
  community: "📋 생활정보",
  notice: "📢 공지/안내",
  daily: "💬 일일 요약",
  kids: "👶 어린이/교육",
};

function resultHref(r: SearchResult): string {
  switch (r.type) {
    case "place": return `/places/${r.id}`;
    case "community": return "/community";
    case "notice": return `/notices/${r.id}`;
    case "daily": return `/daily-chat/${r.id}`;
    case "kids": return `/kids-education/${r.id}`;
  }
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(query)}`)
        .then((r) => r.json())
        .then(setResults);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const filtered = filter === "all" ? results : results.filter((r) => r.type === filter);
  const grouped = filtered.reduce<Record<string, SearchResult[]>>((acc, r) => {
    (acc[r.type] ??= []).push(r);
    return acc;
  }, {});

  return (
    <>
      <div className="md:hidden">
        <Header title="검색" backHref="/" showSearch={false} />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-[var(--border)] mb-4">
          <span>🔍</span>
          <input
            type="text"
            placeholder="검색어를 입력하세요"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-none outline-none flex-1 text-[15px] bg-transparent"
            autoFocus
          />
        </div>

        <FilterTabs tabs={tabs} onSelect={setFilter} />

        {Object.entries(grouped).map(([type, items]) => (
          <div key={type} className="mb-5">
            <div className="text-sm font-semibold text-[var(--primary)] mb-2 pb-1.5 border-b border-[var(--border)]">
              {typeLabels[type]} ({items.length}건)
            </div>
            {items.map((r) => (
              <Link
                key={`${r.type}-${r.id}`}
                href={resultHref(r)}
                className="block py-3 border-b border-[#f0f0f0] no-underline last:border-none"
              >
                <div className="text-sm font-medium text-[var(--foreground)]">{r.title}</div>
                <div className="text-[12px] text-[var(--muted)]">{r.description}</div>
              </Link>
            ))}
          </div>
        ))}

        {query && results.length === 0 && (
          <div className="text-center text-[var(--muted)] py-10">검색 결과가 없습니다.</div>
        )}
      </div>
    </>
  );
}
