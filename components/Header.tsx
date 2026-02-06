import Link from "next/link";

interface HeaderProps {
  title: string;
  backHref?: string;
  showSearch?: boolean;
}

export default function Header({
  title,
  backHref,
  showSearch = true,
}: HeaderProps) {
  return (
    <header className="bg-white px-4 py-3 flex justify-between items-center border-b border-[var(--border)] sticky top-0 z-10">
      <div className="flex items-center gap-2">
        {backHref && (
          <Link href={backHref} className="text-xl no-underline text-[var(--foreground)]">
            ←
          </Link>
        )}
        <h1 className="text-lg font-bold">{title}</h1>
      </div>
      {showSearch && (
        <Link href="/search" className="text-xl no-underline">
          🔍
        </Link>
      )}
    </header>
  );
}
