"use client";

import { CalendarDaysIcon } from "lucide-react";
import { useState } from "react";
import { vi } from "react-day-picker/locale";
import { buttonVariants } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { formatDobInput } from "@/lib/chart/input";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");
const WEEKDAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

// Lịch theo theme (DESIGN.md §6): ngày chọn nền son, hôm nay viền vàng kim, Chủ nhật chữ son
const NAV_BUTTON = cn(buttonVariants({ variant: "ghost" }), "size-8 rounded-full p-0 text-gilt-text select-none hover:bg-accent aria-disabled:opacity-40");
const CALENDAR_CLASSES = {
  button_previous: NAV_BUTTON,
  button_next: NAV_BUTTON,
  dropdown_root:
    "relative flex h-8 items-center rounded-full border border-wood bg-paper-raised px-3 transition-colors hover:border-gilt has-focus-visible:border-cinnabar has-focus-visible:ring-3 has-focus-visible:ring-cinnabar/20",
  caption_label: "flex items-center gap-1 font-serif text-base font-semibold lining-nums select-none [&>svg]:size-3.5 [&>svg]:text-gilt-text",
  weekday: "flex-1 text-caption font-medium text-gilt-text select-none last:text-cinnabar-text",
  day: "group/day relative aspect-square h-full w-full p-0 text-center select-none [&_button]:rounded-full",
  today: "rounded-full font-semibold text-gilt-text ring-1 ring-gilt ring-inset data-[selected=true]:ring-0",
};

function parse(value: string) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!m) return undefined;
  const date = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  return date.getDate() === Number(m[1]) ? date : undefined;
}

// Chỉ mount khi popover mở, nên được gọi new Date() lúc render (không chạy khi prerender)
function DobCalendar({ value, onPick }: { value: string; onPick: (date: Date) => void }) {
  const selected = parse(value);
  const today = new Date();
  return (
    <Calendar
      // gõ ngày hợp lệ khi lịch đang mở → dựng lại để nhảy tới đúng tháng
      key={selected?.getTime()}
      mode="single"
      locale={vi}
      formatters={{ formatWeekdayName: (d) => WEEKDAYS[d.getDay()] }}
      className="p-1 [--cell-radius:9999px] [--cell-size:--spacing(9)]"
      classNames={CALENDAR_CLASSES}
      modifiers={{ sunday: { dayOfWeek: [0] } }}
      modifiersClassNames={{ sunday: "text-cinnabar-text" }}
      captionLayout="dropdown"
      startMonth={new Date(1900, 0)}
      endMonth={today}
      disabled={{ after: today }}
      selected={selected}
      defaultMonth={selected ?? new Date(1990, 0)}
      onSelect={(date) => date && onPick(date)}
    />
  );
}

/** Ngày sinh dd/mm/yyyy: gõ tay hoặc chọn trên lịch. */
export function DobField({
  value,
  onChange,
  onBlur,
  ...inputProps
}: { value: string; onChange: (value: string) => void } & Omit<React.ComponentProps<"input">, "value" | "onChange">) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <div className="relative">
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label="Chọn ngày trên lịch"
              className="absolute top-1/2 left-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-gilt-text transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-cinnabar/30"
            >
              <CalendarDaysIcon className="size-4" />
            </button>
          </PopoverTrigger>
          <Input
            inputMode="numeric"
            autoComplete="bday"
            placeholder="dd/mm/yyyy"
            className="pl-11"
            value={value}
            onChange={(e) => onChange(formatDobInput(e.target.value))}
            onBlur={onBlur}
            {...inputProps}
          />
        </div>
      </PopoverAnchor>
      <PopoverContent align="start" aria-label="Chọn ngày sinh" className="w-auto gap-1 p-2">
        <DobCalendar
          value={value}
          onPick={(date) => {
            onChange(`${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`);
            setOpen(false);
          }}
        />
        <p className="px-2 pb-1 text-caption text-ink-soft">Hoặc gõ trực tiếp dd/mm/yyyy.</p>
      </PopoverContent>
    </Popover>
  );
}
