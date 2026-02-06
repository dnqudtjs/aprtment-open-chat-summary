"use client";

import { useState } from "react";

interface FilterTabsProps {
  tabs: { key: string; label: string }[];
  onSelect: (key: string) => void;
  defaultTab?: string;
}

export default function FilterTabs({ tabs, onSelect, defaultTab }: FilterTabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.key ?? "");

  return (
    <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => {
            setActive(tab.key);
            onSelect(tab.key);
          }}
          className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[13px] cursor-pointer border ${
            active === tab.key
              ? "bg-[var(--primary)] text-white border-[var(--primary)]"
              : "bg-white text-[#666] border-[#ddd]"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
