import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-b border-wood print:hidden">
      <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between px-4 md:px-6">
        <Link href="/" className="font-serif text-h3 font-semibold text-cinnabar-text">
          Tử Vi
        </Link>
        <nav className="flex items-center gap-4 text-ui">
          <Link href="/" className="hover:text-cinnabar-text">
            Lập lá số
          </Link>
          <Link href="/saved" className="hover:text-cinnabar-text">
            Đã lưu
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
