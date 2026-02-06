import Link from "next/link";
import Header from "@/components/Header";
import { getNotices } from "@/lib/data";

export default function NoticesPage() {
  const notices = getNotices();

  return (
    <>
      <div className="md:hidden">
        <Header title="공지/안내" backHref="/" showSearch />
      </div>
      <div className="p-4">
        {notices.map((notice) => (
          <Link
            key={notice.id}
            href={`/notices/${notice.id}`}
            className="block bg-white rounded-xl p-4 mb-2.5 border border-[var(--border)] no-underline"
          >
            {notice.source && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#fef3c7] text-[#b45309] inline-block mb-1.5">
                {notice.source}
              </span>
            )}
            <div className="text-[15px] font-semibold text-[var(--foreground)] mb-1">{notice.title}</div>
            <div className="text-[12px] text-[var(--muted)]">{notice.date}</div>
          </Link>
        ))}
      </div>
    </>
  );
}
