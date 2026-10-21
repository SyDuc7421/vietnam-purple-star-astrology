// Form lập lá số → URL /la-so (SPEC §2, §5.1–5.2).

// hour: 0 = Tý … 11 = Hợi
export const HOURS = [
  { label: "Tý", range: "23:00–00:59" },
  { label: "Sửu", range: "01:00–02:59" },
  { label: "Dần", range: "03:00–04:59" },
  { label: "Mão", range: "05:00–06:59" },
  { label: "Thìn", range: "07:00–08:59" },
  { label: "Tỵ", range: "09:00–10:59" },
  { label: "Ngọ", range: "11:00–12:59" },
  { label: "Mùi", range: "13:00–14:59" },
  { label: "Thân", range: "15:00–16:59" },
  { label: "Dậu", range: "17:00–18:59" },
  { label: "Tuất", range: "19:00–20:59" },
  { label: "Hợi", range: "21:00–22:59" },
] as const;

export const RELATIONSHIPS = [
  { value: "doc_than", label: "Độc thân" },
  { value: "dang_tim_hieu", label: "Đang tìm hiểu" },
  { value: "da_ket_hon", label: "Đã kết hôn" },
  { value: "ly_hon", label: "Ly thân / ly hôn" },
] as const;

export type ChartFormValues = {
  name: string;
  dob: string; // dd/mm/yyyy
  hour: string; // "" | "0".."11"
  gender: "" | "male" | "female";
  region: "bac" | "nam";
  congViec: string;
  moiQuanHe: string;
};

export type ChartFormErrors = Partial<Record<keyof ChartFormValues, string>>;

const MIN_YEAR = 1900;

// Năm < 1976 mới cần phân biệt múi giờ Bắc/Nam
export const needsRegion = (year: number) => year < 1976;

export function formatDobInput(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join("/");
}

const pad = (n: number) => String(n).padStart(2, "0");
const isoDate = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;

export function parseDob(value: string, today: Date): { ok: true; iso: string; year: number } | { ok: false; error: string } {
  if (!value) return { ok: false, error: "Nhập ngày sinh." };
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return { ok: false, error: "Ngày sinh theo dạng dd/mm/yyyy." };

  const [d, m, y] = match.slice(1).map(Number);
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) {
    return { ok: false, error: "Ngày không tồn tại." };
  }
  if (y < MIN_YEAR) return { ok: false, error: `Năm sinh phải từ ${MIN_YEAR}.` };

  const iso = isoDate(y, m, d);
  if (iso > isoDate(today.getFullYear(), today.getMonth() + 1, today.getDate())) {
    return { ok: false, error: "Ngày sinh không được ở tương lai." };
  }
  return { ok: true, iso, year: y };
}

export function validateChartForm(
  values: ChartFormValues,
  today: Date
): { ok: true; href: string } | { ok: false; errors: ChartFormErrors } {
  const errors: ChartFormErrors = {};
  const name = values.name.trim();
  if (!name) errors.name = "Nhập họ tên.";
  const dob = parseDob(values.dob, today);
  if (!dob.ok) errors.dob = dob.error;
  if (values.hour === "") errors.hour = "Chọn giờ sinh.";
  if (!values.gender) errors.gender = "Chọn giới tính.";
  if (Object.keys(errors).length || !dob.ok) return { ok: false, errors };

  const params = new URLSearchParams({ name, dob: dob.iso, hour: values.hour, gender: values.gender });
  if (needsRegion(dob.year)) params.set("region", values.region);
  const congViec = values.congViec.trim();
  if (congViec) params.set("cong_viec", congViec);
  if (values.moiQuanHe) params.set("moi_quan_he", values.moiQuanHe);
  return { ok: true, href: `/la-so?${params}` };
}
