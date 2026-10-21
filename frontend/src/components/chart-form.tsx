"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  type ChartFormErrors,
  type ChartFormValues,
  HOURS,
  RELATIONSHIPS,
  formatDobInput,
  needsRegion,
  parseDob,
  validateChartForm,
} from "@/lib/chart/input";

const INITIAL: ChartFormValues = { name: "", dob: "", hour: "", gender: "", region: "bac", congViec: "", moiQuanHe: "" };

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

/** Form lập lá số (SPEC §2). Submit hợp lệ → /la-so?name&dob&hour&gender[&region]. */
export function ChartForm() {
  const router = useRouter();
  const [values, setValues] = useState(INITIAL);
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
    <form noValidate onSubmit={onSubmit} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <div className="grid content-start gap-2">
        <Label htmlFor="field-name">Họ tên</Label>
        <Input
          id="field-name"
          autoComplete="name"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Nguyễn Văn A"
          {...invalid("name")}
        />
        <FieldError id="field-name-error" message={errors.name} />
      </div>

      <div className="grid content-start gap-2">
        <Label htmlFor="field-dob">Ngày sinh (dương lịch)</Label>
        <Input
          id="field-dob"
          inputMode="numeric"
          autoComplete="bday"
          placeholder="dd/mm/yyyy"
          value={values.dob}
          onChange={(e) => set("dob", formatDobInput(e.target.value))}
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
        <Select value={values.hour} onValueChange={(v) => set("hour", v)}>
          <SelectTrigger id="field-hour" className="w-full" {...invalid("hour")}>
            <SelectValue placeholder="Chọn giờ sinh" />
          </SelectTrigger>
          <SelectContent>
            {HOURS.map((h, i) => (
              <SelectItem key={h.label} value={String(i)}>
                {h.label} ({h.range})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError id="field-hour-error" message={errors.hour} />
        <p className="text-caption text-ink-soft">Sinh 23:00–23:59 (Tý muộn) được tính sang ngày hôm sau. Vẫn nhập ngày như trên giấy tờ.</p>
      </div>

      <fieldset className="grid content-start gap-2">
        <legend className="mb-2 text-sm font-medium">Giới tính</legend>
        <RadioGroup
          value={values.gender}
          onValueChange={(v) => set("gender", v as ChartFormValues["gender"])}
          className="flex gap-6"
          {...invalid("gender")}
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem id="field-gender" value="male" />
            <Label htmlFor="field-gender">Nam</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem id="field-gender-female" value="female" />
            <Label htmlFor="field-gender-female">Nữ</Label>
          </div>
        </RadioGroup>
        <FieldError id="field-gender-error" message={errors.gender} />
      </fieldset>

      {showRegion && (
        <fieldset className="grid content-start gap-2">
          <legend className="mb-2 text-sm font-medium">Nơi sinh</legend>
          <RadioGroup
            value={values.region}
            onValueChange={(v) => set("region", v as ChartFormValues["region"])}
            className="flex gap-6"
          >
            <div className="flex items-center gap-2">
              <RadioGroupItem id="field-region-bac" value="bac" />
              <Label htmlFor="field-region-bac">Miền Bắc</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem id="field-region-nam" value="nam" />
              <Label htmlFor="field-region-nam">Miền Nam</Label>
            </div>
          </RadioGroup>
          <p className="text-caption text-ink-soft">Trước 1976, giờ hai miền có lúc lệch nhau, ảnh hưởng ngày âm lịch.</p>
        </fieldset>
      )}

      <div className="grid content-start gap-2">
        <Label htmlFor="field-cong-viec">
          Công việc <span className="font-normal text-ink-soft">(tùy chọn)</span>
        </Label>
        <Input
          id="field-cong-viec"
          value={values.congViec}
          onChange={(e) => set("congViec", e.target.value)}
          placeholder="Kỹ sư, giáo viên…"
        />
      </div>

      <div className="grid content-start gap-2">
        <Label htmlFor="field-moi-quan-he">
          Mối quan hệ <span className="font-normal text-ink-soft">(tùy chọn)</span>
        </Label>
        <Select value={values.moiQuanHe} onValueChange={(v) => set("moiQuanHe", v)}>
          <SelectTrigger id="field-moi-quan-he" className="w-full">
            <SelectValue placeholder="Không chọn" />
          </SelectTrigger>
          <SelectContent>
            {RELATIONSHIPS.map((r) => (
              <SelectItem key={r.value} value={r.value}>
                {r.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
