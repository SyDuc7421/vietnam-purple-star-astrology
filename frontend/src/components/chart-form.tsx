"use client";

import {
  BriefcaseBusinessIcon,
  ClockIcon,
  HeartHandshakeIcon,
  type LucideIcon,
  MapPinIcon,
  UserRoundIcon,
  VenusAndMarsIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DobField } from "@/components/dob-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  type ChartFormErrors,
  type ChartFormValues,
  HOURS,
  RELATIONSHIPS,
  needsRegion,
  parseDob,
  validateChartForm,
} from "@/lib/chart/input";

const INITIAL: ChartFormValues = { name: "", dob: "", hour: "", gender: "", region: "north", occupation: "", relationship: "" };

// thứ tự focus khi có lỗi
const FIELD_ORDER = ["name", "dob", "hour", "gender"] as const;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-caption text-cinnabar-text">
      {message}
    </p>
  );
}

function Optional() {
  return <span className="font-normal text-ink-soft">(tùy chọn)</span>;
}

const iconClass = "pointer-events-none size-4 text-gilt-text";

/** Select có icon vàng kim ở đầu, cùng kiểu với Input (DESIGN.md §6). */
function IconSelect({
  id,
  icon: Icon,
  placeholder,
  value,
  onValueChange,
  options,
  ...triggerProps
}: {
  id: string;
  icon: LucideIcon;
  placeholder: string;
  value: string;
  onValueChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
} & React.ComponentProps<typeof SelectTrigger>) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger id={id} className="w-full" {...triggerProps}>
        <span className="flex min-w-0 items-center gap-2.5">
          <Icon className={iconClass} />
          <SelectValue placeholder={placeholder} />
        </span>
      </SelectTrigger>
      <SelectContent position="popper" className="w-(--radix-select-trigger-width)">
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

// Giờ Tý tách sớm / muộn: Tý muộn (23:00–23:59) tính sang ngày hôm sau (docs/decisions/004)
const HOUR_OPTIONS = [
  { value: "late_rat_hour", label: "Tý muộn (23:00–23:59)" },
  { value: "0", label: "Tý sớm (00:00–00:59)" },
  ...HOURS.slice(1).map((h, i) => ({ value: String(i + 1), label: `${h.label} (${h.range})` })),
];
const GENDER_OPTIONS = [
  { value: "male", label: "Nam" },
  { value: "female", label: "Nữ" },
] as const;
const REGION_OPTIONS = [
  { value: "north", label: "Miền Bắc" },
  { value: "south", label: "Miền Nam" },
] as const;

/** Form lập lá số (SPEC §2). Submit hợp lệ → /chart?name&dob&hour&gender[&region]. */
export function ChartForm({ initial = INITIAL }: { initial?: ChartFormValues }) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<ChartFormErrors>({});

  // chỉ cần năm để quyết định hiện "Nơi sinh"; kiểm tra đầy đủ chạy lúc blur / submit
  const year = Number(/^\d{2}\/\d{2}\/(\d{4})$/.exec(values.dob)?.[1]);
  const showRegion = year >= 1900 && needsRegion(year);

  function set<K extends keyof ChartFormValues>(key: K, value: ChartFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = validateChartForm(values, new Date());
    if (result.ok) {
      router.push(result.href);
      return;
    }
    setErrors(result.errors);
    const first = FIELD_ORDER.find((k) => result.errors[k]);
    if (first) document.getElementById(`field-${first}`)?.focus();
  }

  const invalid = (key: keyof ChartFormValues) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": `field-${key}-error` } : {};

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-x-5 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="grid content-start gap-2">
        <Label htmlFor="field-name">Họ tên</Label>
        <div className="relative">
          <UserRoundIcon className={`absolute top-1/2 left-4 -translate-y-1/2 ${iconClass}`} />
          <Input
            id="field-name"
            autoComplete="name"
            className="pl-11"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Nguyễn Văn A"
            {...invalid("name")}
          />
        </div>
        <FieldError id="field-name-error" message={errors.name} />
      </div>

      <div className="grid content-start gap-2">
        <Label htmlFor="field-dob">Ngày sinh (dương lịch)</Label>
        <DobField
          id="field-dob"
          value={values.dob}
          onChange={(v) => set("dob", v)}
          onBlur={() => {
            const dob = parseDob(values.dob, new Date());
            if (values.dob && !dob.ok) setErrors((er) => ({ ...er, dob: dob.error }));
          }}
          {...invalid("dob")}
        />
        <FieldError id="field-dob-error" message={errors.dob} />
      </div>

      <div className="grid content-start gap-2">
        <Label htmlFor="field-hour">Giờ sinh</Label>
        <IconSelect
          id="field-hour"
          icon={ClockIcon}
          placeholder="Chọn giờ sinh"
          value={values.hour}
          onValueChange={(v) => set("hour", v)}
          options={HOUR_OPTIONS}
          {...invalid("hour")}
        />
        <FieldError id="field-hour-error" message={errors.hour} />
        <p className="text-caption text-ink-soft">Sinh 23:00–23:59 chọn Tý muộn: lá số tính sang ngày hôm sau. Vẫn nhập ngày như trên giấy tờ.</p>
      </div>

      <div className="grid content-start gap-2">
        <Label htmlFor="field-gender">Giới tính</Label>
        <IconSelect
          id="field-gender"
          icon={VenusAndMarsIcon}
          placeholder="Chọn giới tính"
          value={values.gender}
          onValueChange={(v) => set("gender", v as ChartFormValues["gender"])}
          options={GENDER_OPTIONS}
          {...invalid("gender")}
        />
        <FieldError id="field-gender-error" message={errors.gender} />
      </div>

      {showRegion && (
        <div className="grid content-start gap-2">
          <Label htmlFor="field-region">Nơi sinh</Label>
          <IconSelect
            id="field-region"
            icon={MapPinIcon}
            placeholder="Chọn nơi sinh"
            value={values.region}
            onValueChange={(v) => set("region", v as ChartFormValues["region"])}
            options={REGION_OPTIONS}
          />
          <p className="text-caption text-ink-soft">Trước 1976, giờ hai miền có lúc lệch nhau, ảnh hưởng ngày âm lịch.</p>
        </div>
      )}

      <div className="grid content-start gap-2">
        <Label htmlFor="field-cong-viec">
          Công việc <Optional />
        </Label>
        <div className="relative">
          <BriefcaseBusinessIcon className={`absolute top-1/2 left-4 -translate-y-1/2 ${iconClass}`} />
          <Input
            id="field-cong-viec"
            className="pl-11"
            value={values.occupation}
            onChange={(e) => set("occupation", e.target.value)}
            placeholder="Kỹ sư, giáo viên…"
          />
        </div>
      </div>

      <div className="grid content-start gap-2">
        <Label htmlFor="field-moi-quan-he">
          Mối quan hệ <Optional />
        </Label>
        <IconSelect
          id="field-moi-quan-he"
          icon={HeartHandshakeIcon}
          placeholder="Không chọn"
          value={values.relationship}
          onValueChange={(v) => set("relationship", v)}
          options={RELATIONSHIPS}
        />
      </div>

      <div className="flex flex-col items-center gap-3 pt-2 md:col-span-full">
        <Button type="submit" variant="gilded" size="cta">
          Lập lá số
        </Button>
        <p className="max-w-md text-center text-caption text-ink-soft">Các trường tùy chọn giúp phần luận giải sát với hoàn cảnh của bạn hơn.</p>
      </div>
    </form>
  );
}
