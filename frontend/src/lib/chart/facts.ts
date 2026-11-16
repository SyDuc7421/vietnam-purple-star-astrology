import { BRANCHES, STEMS, type Branch, type Chart, type Palace, type Star } from "./types";

// Dữ kiện của một cung, tính từ Chart JSON để hiển thị panel (SPEC §3.4).
// Bản tạm phía client; sau này lấy từ FactSheet của engine (SPEC §6.1).

const MALEFIC_STARS = new Set(["kinh_duong", "da_la", "dia_khong", "dia_kiep", "hoa_tinh", "linh_tinh"]);
const TRANSFORMATION_STARS = new Set(["hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky"]);

export const shiftBranch = (b: Branch, n: number) => BRANCHES[(BRANCHES.indexOf(b) + n + 12) % 12];

// Tam hợp (±4) + xung chiếu (+6)
export function trineOf(b: Branch) {
  return { trine: [shiftBranch(b, 4), shiftBranch(b, 8)] as [Branch, Branch], opposite: shiftBranch(b, 6) };
}

const palaceAt = (chart: Chart, b: Branch) => chart.palaces.find((p) => p.branch === b)!;

// Thứ tự 12 cung bắt đầu từ Mệnh, đi thuận địa chi
export function palacesFromLife(chart: Chart) {
  return BRANCHES.map((_, i) => palaceAt(chart, shiftBranch(chart.center.life_branch, i)));
}

export type PalaceFacts = {
  palace: Palace;
  majors: Star[];
  good: Star[];
  bad: Star[];
  flowing: Star[];
  transformations: Star[];
  noMainStar: { from: Branch; stars: Star[] } | null;
  voids: ("tuan" | "triet")[];
  trinePalaces: { role: "trine" | "opposite"; palace: Palace }[];
  maleficConvergence: { star: Star; branch: Branch }[];
  decade: [number, number];
};

export function palaceFacts(chart: Chart, branch: Branch): PalaceFacts {
  const palace = palaceAt(chart, branch);
  const natal = palace.stars.filter((s) => !s.flowing);
  const majors = natal.filter((s) => s.kind === "main");
  const minors = natal.filter((s) => s.kind === "minor");

  const { trine, opposite } = trineOf(branch);
  const oppositePalace = palaceAt(chart, opposite);

  const voids: PalaceFacts["voids"] = [];
  if (chart.center.tuan.includes(branch)) voids.push("tuan");
  if (chart.center.triet.includes(branch)) voids.push("triet");

  return {
    palace,
    majors,
    good: minors.filter((s) => s.polarity !== "bad"),
    bad: minors.filter((s) => s.polarity === "bad"),
    flowing: palace.stars.filter((s) => s.flowing),
    transformations: minors.filter((s) => TRANSFORMATION_STARS.has(s.id)),
    noMainStar: majors.length ? null : { from: opposite, stars: oppositePalace.stars.filter((s) => s.kind === "main") },
    voids,
    trinePalaces: [
      ...trine.map((b) => ({ role: "trine" as const, palace: palaceAt(chart, b) })),
      { role: "opposite" as const, palace: oppositePalace },
    ],
    maleficConvergence: [branch, ...trine, opposite].flatMap((b) =>
      palaceAt(chart, b)
        .stars.filter((s) => !s.flowing && MALEFIC_STARS.has(s.id))
        .map((star) => ({ star, branch: b }))
    ),
    decade: [palace.decade_start, palace.decade_start + 9],
  };
}

// Tóm tắt nhanh đầu trang /chart (SPEC §2), không gọi AI
export function quickSummary(chart: Chart) {
  const board = chart.center;
  const lifePalace = palaceAt(chart, board.life_branch);
  return {
    life: { branch: lifePalace.branch, stem: lifePalace.stem, majors: lifePalace.stars.filter((s) => s.kind === "main" && !s.flowing) },
    body: { branch: board.body_branch, palace: palaceAt(chart, board.body_branch).name },
    cuc: board.cuc.id,
    nayin: board.nayin,
    lifeRuler: board.life_ruler,
    bodyRuler: board.body_ruler,
    yinYang: board.yin_yang,
    yinYangHarmony: board.yin_yang_harmony,
  };
}

// Hạn tại năm xem (cùng quy ước với engine facts.py): tuổi âm = năm xem − năm âm sinh + 1
export function periodInfo(chart: Chart) {
  const board = chart.center;
  const age = board.view_year - board.lunar.y + 1;
  const decadePalace = chart.palaces.find((p) => p.decade_start <= age && age <= p.decade_start + 9);
  const yearBranch = BRANCHES[(board.view_year + 8) % 12];
  const minorLimitPalace = chart.palaces.find((p) => p.minor_limit_branch === yearBranch)!;
  return {
    age,
    decade: decadePalace ? { branch: decadePalace.branch, range: [decadePalace.decade_start, decadePalace.decade_start + 9] as [number, number] } : null,
    minorLimit: { branch: minorLimitPalace.branch, yearBranch },
  };
}

// Lưu nguyệt (cùng quy ước engine facts.py, docs/decisions/010): tháng Giêng tại lưu Đẩu Quân =
// Thái Tuế năm xem − (tháng sinh − 1) + giờ sinh (Tý = 0); các tháng sau đếm thuận. → cung nào có những tháng nào
export function monthlyByBranch(chart: Chart): Partial<Record<Branch, number[]>> {
  const board = chart.center;
  const yearBranch = BRANCHES[(board.view_year + 8) % 12];
  const start = shiftBranch(yearBranch, chart.meta.input.hour - (board.lunar.m - 1));
  const out: Partial<Record<Branch, number[]>> = {};
  for (let k = 1; k <= 12; k++) {
    const b = shiftBranch(start, k - 1);
    (out[b] ??= []).push(k);
  }
  return out;
}

// Bảng Tứ Hóa theo can (cùng engine stars.TRANSFORMATION_STARS): Lộc, Quyền, Khoa, Kỵ
const TRANSFORMATION_BY_STEM: Record<(typeof STEMS)[number], [string, string, string, string]> = {
  giap: ["liem_trinh", "pha_quan", "vu_khuc", "thai_duong"],
  at: ["thien_co", "thien_luong", "tu_vi", "thai_am"],
  binh: ["thien_dong", "thien_co", "van_xuong", "liem_trinh"],
  dinh: ["thai_am", "thien_dong", "thien_co", "cu_mon"],
  mau: ["tham_lang", "thai_am", "huu_bat", "thien_co"],
  ky: ["vu_khuc", "tham_lang", "thien_luong", "van_khuc"],
  canh: ["thai_duong", "vu_khuc", "thai_am", "thien_dong"],
  tan: ["cu_mon", "thai_duong", "van_khuc", "van_xuong"],
  nham: ["thien_luong", "tu_vi", "ta_phu", "vu_khuc"],
  quy: ["pha_quan", "cu_mon", "thai_am", "tham_lang"],
};
export const YEARLY_TRANSFORMATION_LABEL = ["Lưu Lộc", "Lưu Quyền", "Lưu Khoa", "Lưu Kỵ"] as const;

// Lưu Tứ Hóa của năm xem (cùng engine facts.py f.period.yearly_transformation.*): cung của sao gốc được hóa → nhãn
export function yearlyTransformations(chart: Chart): Partial<Record<Branch, { label: string; star: string }[]>> {
  const stem = STEMS[(chart.center.view_year + 6) % 10];
  const out: Partial<Record<Branch, { label: string; star: string }[]>> = {};
  TRANSFORMATION_BY_STEM[stem].forEach((star, i) => {
    const p = chart.palaces.find((p) => p.stars.some((s) => s.id === star && !s.flowing));
    if (p) (out[p.branch] ??= []).push({ label: YEARLY_TRANSFORMATION_LABEL[i], star });
  });
  return out;
}
