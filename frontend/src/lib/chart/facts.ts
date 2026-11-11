import { BRANCHES, STEMS, type Branch, type Chart, type Palace, type Star } from "./types";

// Dữ kiện của một cung, tính từ Chart JSON để hiển thị panel (SPEC §3.4).
// Bản tạm phía client; sau này lấy từ FactSheet của engine (SPEC §6.1).

const SAT_TINH = new Set(["kinh_duong", "da_la", "dia_khong", "dia_kiep", "hoa_tinh", "linh_tinh"]);
const TU_HOA = new Set(["hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky"]);

export const shiftBranch = (b: Branch, n: number) => BRANCHES[(BRANCHES.indexOf(b) + n + 12) % 12];

// Tam hợp (±4) + xung chiếu (+6)
export function tamPhuong(b: Branch) {
  return { tamHop: [shiftBranch(b, 4), shiftBranch(b, 8)] as [Branch, Branch], xung: shiftBranch(b, 6) };
}

const palaceAt = (chart: Chart, b: Branch) => chart.palaces.find((p) => p.branch === b)!;

// Thứ tự 12 cung bắt đầu từ Mệnh, đi thuận địa chi
export function palacesFromMenh(chart: Chart) {
  return BRANCHES.map((_, i) => palaceAt(chart, shiftBranch(chart.thien_ban.cung_menh, i)));
}

export type PalaceFacts = {
  palace: Palace;
  majors: Star[];
  good: Star[];
  bad: Star[];
  luu: Star[];
  tuHoa: Star[];
  vcd: { from: Branch; stars: Star[] } | null;
  tuanTriet: ("tuan" | "triet")[];
  tamPhuong: { role: "tam_hop" | "xung_chieu"; palace: Palace }[];
  satHoi: { star: Star; branch: Branch }[];
  daiHan: [number, number];
};

export function palaceFacts(chart: Chart, branch: Branch): PalaceFacts {
  const palace = palaceAt(chart, branch);
  const natal = palace.stars.filter((s) => !s.luu);
  const majors = natal.filter((s) => s.kind === "chinh");
  const minors = natal.filter((s) => s.kind === "phu");

  const { tamHop, xung } = tamPhuong(branch);
  const xungPalace = palaceAt(chart, xung);

  const tuanTriet: PalaceFacts["tuanTriet"] = [];
  if (chart.thien_ban.tuan.includes(branch)) tuanTriet.push("tuan");
  if (chart.thien_ban.triet.includes(branch)) tuanTriet.push("triet");

  return {
    palace,
    majors,
    good: minors.filter((s) => s.polarity !== "xau"),
    bad: minors.filter((s) => s.polarity === "xau"),
    luu: palace.stars.filter((s) => s.luu),
    tuHoa: minors.filter((s) => TU_HOA.has(s.id)),
    vcd: majors.length ? null : { from: xung, stars: xungPalace.stars.filter((s) => s.kind === "chinh") },
    tuanTriet,
    tamPhuong: [
      ...tamHop.map((b) => ({ role: "tam_hop" as const, palace: palaceAt(chart, b) })),
      { role: "xung_chieu" as const, palace: xungPalace },
    ],
    satHoi: [branch, ...tamHop, xung].flatMap((b) =>
      palaceAt(chart, b)
        .stars.filter((s) => !s.luu && SAT_TINH.has(s.id))
        .map((star) => ({ star, branch: b }))
    ),
    daiHan: [palace.dai_han, palace.dai_han + 9],
  };
}

// Tóm tắt nhanh đầu trang /la-so (SPEC §2), không gọi AI
export function quickSummary(chart: Chart) {
  const tb = chart.thien_ban;
  const menh = palaceAt(chart, tb.cung_menh);
  return {
    menh: { branch: menh.branch, stem: menh.stem, majors: menh.stars.filter((s) => s.kind === "chinh" && !s.luu) },
    than: { branch: tb.cung_than, palace: palaceAt(chart, tb.cung_than).name },
    cuc: tb.cuc.id,
    banMenh: tb.ban_menh,
    menhChu: tb.menh_chu,
    thanChu: tb.than_chu,
    amDuong: tb.am_duong,
    thuanNghich: tb.thuan_nghich,
  };
}

// Hạn tại năm xem (cùng quy ước với engine facts.py): tuổi âm = năm xem − năm âm sinh + 1
export function hanInfo(chart: Chart) {
  const tb = chart.thien_ban;
  const age = tb.view_year - tb.lunar.y + 1;
  const dai = chart.palaces.find((p) => p.dai_han <= age && age <= p.dai_han + 9);
  const yearBranch = BRANCHES[(tb.view_year + 8) % 12];
  const tieu = chart.palaces.find((p) => p.tieu_han === yearBranch)!;
  return {
    age,
    daiHan: dai ? { branch: dai.branch, range: [dai.dai_han, dai.dai_han + 9] as [number, number] } : null,
    tieuHan: { branch: tieu.branch, yearBranch },
  };
}

// Lưu nguyệt (cùng quy ước engine facts.py, docs/decisions/010): tháng Giêng tại lưu Đẩu Quân =
// Thái Tuế năm xem − (tháng sinh − 1) + giờ sinh (Tý = 0); các tháng sau đếm thuận. → cung nào có những tháng nào
export function luuNguyet(chart: Chart): Partial<Record<Branch, number[]>> {
  const tb = chart.thien_ban;
  const yearBranch = BRANCHES[(tb.view_year + 8) % 12];
  const start = shiftBranch(yearBranch, chart.meta.input.hour - (tb.lunar.m - 1));
  const out: Partial<Record<Branch, number[]>> = {};
  for (let k = 1; k <= 12; k++) {
    const b = shiftBranch(start, k - 1);
    (out[b] ??= []).push(k);
  }
  return out;
}

// Bảng Tứ Hóa theo can (cùng engine stars.TU_HOA): Lộc, Quyền, Khoa, Kỵ
const TU_HOA_BY_STEM: Record<(typeof STEMS)[number], [string, string, string, string]> = {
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
export const LUU_HOA_LABEL = ["Lưu Lộc", "Lưu Quyền", "Lưu Khoa", "Lưu Kỵ"] as const;

// Lưu Tứ Hóa của năm xem (cùng engine facts.py f.han.luu_tu_hoa.*): cung của sao gốc được hóa → nhãn
export function luuTuHoa(chart: Chart): Partial<Record<Branch, { hoa: string; star: string }[]>> {
  const stem = STEMS[(chart.thien_ban.view_year + 6) % 10];
  const out: Partial<Record<Branch, { hoa: string; star: string }[]>> = {};
  TU_HOA_BY_STEM[stem].forEach((star, i) => {
    const p = chart.palaces.find((p) => p.stars.some((s) => s.id === star && !s.luu));
    if (p) (out[p.branch] ??= []).push({ hoa: LUU_HOA_LABEL[i], star });
  });
  return out;
}
