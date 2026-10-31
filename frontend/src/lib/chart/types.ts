// Chart JSON canonical — SPEC §5.4. Engine trả ID ASCII; nhãn tiếng Việt ở labels.ts.

// Thứ tự địa chi (ty = Tý, ti = Tỵ)
export const BRANCHES = ["ty", "suu", "dan", "mao", "thin", "ti", "ngo", "mui", "than", "dau", "tuat", "hoi"] as const;
export type Branch = (typeof BRANCHES)[number];

export const STEMS = ["giap", "at", "binh", "dinh", "mau", "ky", "canh", "tan", "nham", "quy"] as const;
export type Stem = (typeof STEMS)[number];

export type Element = "kim" | "moc" | "thuy" | "hoa" | "tho";
// Đắc tính: Miếu / Vượng / Đắc / Bình / Hãm
export type Brightness = "M" | "V" | "D" | "B" | "H";

export type Star = {
  id: string;
  kind: "chinh" | "phu";
  brightness?: Brightness;
  element: Element;
  polarity: "tot" | "xau" | null;
  luu?: boolean;
  hoa_of?: string; // Tứ Hóa: sao mà Hóa đi kèm
};

export type Palace = {
  branch: Branch;
  stem: Stem;
  name: string;
  is_than: boolean;
  dai_han: number;
  tieu_han: Branch;
  trang_sinh: string;
  stars: Star[];
};

// Input engine nhận (không có họ tên — SPEC §9)
export type ChartInput = {
  dob: string;
  hour: number;
  gender: "male" | "female";
  region: "bac" | "nam";
  ty_muon: boolean;
  view_year: number;
};

export type ThienBan = {
  solar: string;
  lunar: { y: number; m: number; d: number; leap: boolean };
  can_chi: { year: string; month: string; day: string; hour: string };
  am_duong: string;
  ban_menh: string;
  cuc: { id: string; so: number };
  menh_chu: string;
  than_chu: string;
  cung_menh: Branch;
  cung_than: Branch;
  thuan_nghich: string;
  tuan: [Branch, Branch];
  triet: [Branch, Branch];
  view_year: number;
};

export type Chart = {
  meta: { engine_version: string; input: ChartInput; normalized?: { solar: string; tz: number } };
  thien_ban: ThienBan;
  palaces: Palace[];
};

// Cách cục khớp (SPEC §6.2)
export type RuleMatch = {
  rule_id: string;
  name_key: string;
  palace: string;
  branch: Branch;
  effects: { effect: "tang" | "giam"; note_key: string }[];
  evidence_fact_ids: string[];
  status: "draft" | "agent_reviewed" | "expert_reviewed";
};

// Tổ hợp sao khớp tại một cung (kb/to_hop)
export type ToHopMatch = { key: string; palace: string; branch: Branch };

export type FactsResult = {
  facts: ({ id: string; type: string } & Record<string, unknown>)[];
  rules_version: string;
  matches: RuleMatch[];
  to_hop: ToHopMatch[];
};
