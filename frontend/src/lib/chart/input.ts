// Form lập lá số → URL /chart (SPEC §2, §5.1–5.2).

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

export type Region = "north" | "south";

export type ChartFormValues = {
  name: string;
  dob: string; // dd/mm/yyyy
  hour: string; // "" | "0".."11" | "late_rat_hour" (giờ Tý, sinh 23:00–23:59)
  gender: "" | "male" | "female";
  region: Region;
  occupation: string;
  relationship: string;
};

// Input lá số trên URL /chart — nguồn sự thật (SPEC §2)
export type ChartQuery = {
  name: string;
  dob: string; // YYYY-MM-DD
  hour: number;
  gender: "male" | "female";
  region?: Region;
  late_rat_hour?: boolean; // chỉ đi với hour = 0 (docs/decisions/004)
  occupation?: string;
  relationship?: string;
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
  if (Object.keys(errors).length || !dob.ok || !values.gender) return { ok: false, errors };

  const occupation = values.occupation.trim();
  return {
    ok: true,
    href: chartHref({
      name,
      dob: dob.iso,
      hour: values.hour === "late_rat_hour" ? 0 : Number(values.hour),
      gender: values.gender,
      ...(values.hour === "late_rat_hour" && { late_rat_hour: true }),
      ...(needsRegion(dob.year) && { region: values.region }),
      ...(occupation && { occupation }),
      ...(values.relationship && { relationship: values.relationship }),
    }),
  };
}

export function chartHref(q: ChartQuery) {
  const params = new URLSearchParams({ name: q.name, dob: q.dob, hour: String(q.hour), gender: q.gender });
  if (q.region) params.set("region", q.region);
  if (q.late_rat_hour) params.set("late_rat_hour", "1");
  if (q.occupation) params.set("occupation", q.occupation);
  if (q.relationship) params.set("relationship", q.relationship);
  return `/chart?${params}`;
}

const LEGACY_REGION: Record<string, Region> = { bac: "north", nam: "south" };

// Đọc query /chart; sai bất kỳ trường bắt buộc nào → null
export function parseChartQuery(params: URLSearchParams): ChartQuery | null {
  const name = params.get("name")?.trim();
  const dob = params.get("dob") ?? "";
  const hourRaw = params.get("hour") ?? "";
  const hour = Number(hourRaw);
  const gender = params.get("gender");
  // Link và lá số lưu trước decision 012 dùng region=bac|nam, ty_muon=1, cong_viec, moi_quan_he
  const regionRaw = params.get("region");
  const region = regionRaw === null ? null : (LEGACY_REGION[regionRaw] ?? regionRaw);

  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);
  const date = m && new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const dobValid = !!m && !!date && date.getDate() === Number(m[3]) && date.getMonth() === Number(m[2]) - 1;

  if (!name || !dobValid || !/^\d{1,2}$/.test(hourRaw) || hour > 11) return null;
  if (gender !== "male" && gender !== "female") return null;
  if (region !== null && region !== "north" && region !== "south") return null;
  const lateRatHour = params.get("late_rat_hour") === "1" || params.get("ty_muon") === "1";
  if (lateRatHour && hour !== 0) return null;

  const occupation = (params.get("occupation") ?? params.get("cong_viec"))?.trim();
  const relationship = params.get("relationship") ?? params.get("moi_quan_he");
  return {
    name,
    dob,
    hour,
    gender,
    ...(region && { region }),
    ...(lateRatHour && { late_rat_hour: true }),
    ...(occupation && { occupation }),
    ...(relationship && { relationship }),
  };
}

// Điền lại form từ URL (khi lá số lỗi, cho người dùng sửa — SPEC §3.5)
export function queryToFormValues(q: ChartQuery): ChartFormValues {
  return {
    name: q.name,
    dob: q.dob.split("-").reverse().join("/"),
    hour: q.late_rat_hour ? "late_rat_hour" : String(q.hour),
    gender: q.gender,
    region: q.region ?? "north",
    occupation: q.occupation ?? "",
    relationship: q.relationship ?? "",
  };
}
