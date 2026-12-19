export const BRANCHES = ["ty", "suu", "dan", "mao", "thin", "ti", "ngo", "mui", "than", "dau", "tuat", "hoi"] as const;
export type Branch = (typeof BRANCHES)[number];

export const STEMS = ["giap", "at", "binh", "dinh", "mau", "ky", "canh", "tan", "nham", "quy"] as const;
export type Stem = (typeof STEMS)[number];

export type Element = "kim" | "moc" | "thuy" | "hoa" | "tho";
export type Brightness = "M" | "V" | "D" | "B" | "H";

export type Star = {
  id: string;
  kind: "main" | "minor";
  brightness?: Brightness;
  element: Element;
  polarity: "good" | "bad" | null;
  flowing?: boolean;
  transforms?: string;
};

export type Palace = {
  branch: Branch;
  stem: Stem;
  name: string;
  is_body: boolean;
  decade_start: number;
  minor_limit_branch: Branch;
  life_stage: string;
  stars: Star[];
};

export type ChartInput = {
  dob: string;
  hour: number;
  gender: "male" | "female";
  region: "north" | "south";
  late_rat_hour: boolean;
  view_year: number;
};

export type CenterBoard = {
  solar: string;
  lunar: { y: number; m: number; d: number; leap: boolean };
  stem_branch: { year: string; month: string; day: string; hour: string };
  yin_yang: string;
  nayin: string;
  cuc: { id: string; number: number };
  life_ruler: string;
  body_ruler: string;
  life_branch: Branch;
  body_branch: Branch;
  yin_yang_harmony: "concordant" | "discordant";
  tuan: [Branch, Branch];
  triet: [Branch, Branch];
  view_year: number;
};

export type Chart = {
  meta: { engine_version: string; input: ChartInput; normalized?: { solar: string; tz: number } };
  center: CenterBoard;
  palaces: Palace[];
};

export type RuleMatch = {
  rule_id: string;
  name_key: string;
  palace: string;
  branch: Branch;
  effects: { effect: "raise" | "lower"; note_key: string }[];
  evidence_fact_ids: string[];
  status: "draft" | "agent_reviewed" | "expert_reviewed";
};

export type ComboMatch = { key: string; palace: string; branch: Branch };

export type FactsResult = {
  facts: ({ id: string; type: string } & Record<string, unknown>)[];
  rules_version: string;
  matches: RuleMatch[];
  combos: ComboMatch[];
};
