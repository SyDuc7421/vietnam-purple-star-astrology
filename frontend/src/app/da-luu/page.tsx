import type { Metadata } from "next";

export const metadata: Metadata = { title: "Lá số đã lưu" };

export default function SavedChartsPage() {
  return (
    <section className="mx-auto max-w-[1200px] space-y-4 px-4 py-8 md:px-6">
      <h1 className="font-serif text-h1 font-bold">Lá số đã lưu</h1>
      {/* TODO(M2): danh sách từ localStorage — SPEC §2 */}
    </section>
  );
}
