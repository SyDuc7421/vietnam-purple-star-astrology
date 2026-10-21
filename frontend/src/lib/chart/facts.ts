import { BRANCHES, type Branch, type Chart, type Palace, type Star } from "./types";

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
