// SPEC §3.5 — disclaimer cố định cuối trang
export function SiteFooter() {
  return (
    <footer className="border-t border-wood print:hidden">
      <p className="mx-auto w-full max-w-[1200px] px-4 py-6 text-caption text-ink-soft md:px-6">
        Nội dung mang tính tham khảo, không thay thế tư vấn chuyên môn.
      </p>
    </footer>
  );
}
