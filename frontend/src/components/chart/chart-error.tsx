import { ChartForm } from "@/components/chart-form";
import type { ChartFormValues } from "@/lib/chart/input";

export function ChartError({ title, message, initial }: { title: string; message: string; initial?: ChartFormValues }) {
  return (
    <div className="space-y-6">
      <div role="alert" className="rounded-[var(--radius)] border border-cinnabar bg-card px-5 py-4">
        <p className="font-serif text-lg font-semibold text-cinnabar-text">{title}</p>
        <p className="text-ui text-ink-soft">{message}</p>
      </div>
      <ChartForm initial={initial} />
    </div>
  );
}
