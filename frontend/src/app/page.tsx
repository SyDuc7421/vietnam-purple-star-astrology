import { ChartForm } from "@/components/chart-form";
import { DrumWatermark } from "@/components/ornaments/drum-watermark";

export default function HomePage() {
  return (
    <>
      {/* hero: tràn 100% chiều ngang, chỉ trang trí */}
      <section aria-hidden="true" className="relative isolate aspect-[1440/370] min-h-40 w-full overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[url(/assets/hero-bg.png)] bg-cover bg-bottom bg-no-repeat dark:opacity-15" />
        <DrumWatermark className="absolute top-0 left-1/2 -z-10 w-[min(640px,70vw)] -translate-x-1/2 -translate-y-1/3" />
        {/* hoà mép dưới hero vào nền trang */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-paper" />
      </section>

      <section className="relative isolate w-full px-4 pt-6 pb-16 md:px-6 md:pb-24">
        <div className="absolute inset-0 -z-10 bg-[url(/assets/feature-bg.png)] bg-cover bg-bottom bg-no-repeat opacity-60 dark:opacity-10" />
        <div className="absolute inset-x-0 top-0 -z-10 h-1/3 bg-linear-to-b from-paper to-transparent" />

        <div className="mx-auto max-w-5xl">
          <header className="mb-10 text-center">
            <h1 className="font-serif text-h1 font-bold text-gilt-text md:text-display">Lập lá số Tử Vi</h1>
            <p className="mx-auto mt-3 max-w-xl font-reading text-body text-ink-soft">
              Tử Vi Đẩu Số theo Nam phái. Nhập ngày giờ sinh dương lịch để xem bàn lá số 12 cung.
            </p>
          </header>
          <ChartForm />
        </div>
      </section>
    </>
  );
}
