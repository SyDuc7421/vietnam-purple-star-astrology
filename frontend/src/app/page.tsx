import { ChartForm } from "@/components/chart-form";
import { Cloud } from "@/components/ornaments/cloud";
import { DrumWatermark } from "@/components/ornaments/drum-watermark";

// Tạm ẩn mây ở hero; đổi thành true để hiện lại
const SHOW_CLOUDS: boolean = false;

export default function HomePage() {
  return (
    <>
      {/* hero: tràn 100% chiều ngang, cao đủ để trống đồng hiện trọn; núi ở đáy, mây trôi, tiêu đề ở giữa */}
      <section className="relative isolate flex min-h-[clamp(520px,88vh,820px)] w-full items-center justify-center overflow-hidden px-4">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 aspect-[1440/370] min-h-40 bg-[url(/assets/hero-bg.svg)] bg-cover bg-bottom bg-no-repeat dark:opacity-15"
        />
        <DrumWatermark className="absolute top-[40%] left-1/2 -z-10 w-[min(600px,88vw,64vh)] -translate-x-1/2 -translate-y-1/2 animate-drum-intro" />
        {SHOW_CLOUDS && (
          <>
            <Cloud variant={1} className="top-[12%] left-[3%] w-28 md:w-50" style={{ animationDuration: "26s" }} />
            <Cloud variant={2} className="top-[30%] right-[3%] w-40 md:w-64" style={{ animationDuration: "20s", animationDelay: "-8s" }} />
            <Cloud variant={3} className="top-[7%] right-[20%] hidden w-44 opacity-45 blur-[1px] md:block" style={{ animationDuration: "30s", animationDelay: "-15s" }} />
            <Cloud variant={4} className="top-[42%] left-[16%] hidden w-32 opacity-35 blur-[1px] md:block" style={{ animationDuration: "18s", animationDelay: "-4s" }} />
          </>
        )}
        {/* hoà mép dưới hero vào nền trang */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-linear-to-b from-transparent to-paper" />

        <header className="-mt-[16vh] text-center">
          <h1 className="font-serif text-h1 font-bold text-gilt-text md:text-display">Lập lá số Tử Vi</h1>
          <p className="mx-auto mt-3 max-w-xl font-reading text-body text-ink-soft">
            Tử Vi Đẩu Số theo Nam phái. Nhập ngày giờ sinh dương lịch để xem bàn lá số 12 cung.
          </p>
        </header>
      </section>

      <section className="relative isolate w-full px-4 pt-6 pb-16 md:px-6 md:pb-24">
        <div className="absolute inset-0 -z-10 bg-[url(/assets/feature-bg.svg)] bg-cover bg-bottom bg-no-repeat opacity-60 dark:opacity-10" />
        <div className="absolute inset-x-0 top-0 -z-10 h-1/3 bg-linear-to-b from-paper to-transparent" />

        <div className="mx-auto max-w-5xl">
          <ChartForm />
        </div>
      </section>
    </>
  );
}
