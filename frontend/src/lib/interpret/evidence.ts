// Chip "căn cứ" cho mỗi đoạn luận giải (SPEC §3.4): nhãn đọc được + cung để highlight trên bàn lá số.
import { PALACE_LABEL, STAR_LABEL, cachLabel, toHopTitle } from "@/lib/chart/labels";
import type { Claim } from "./types";

export type Evidence = { id: string; label: string; palace: string | null };

const HOA_LABEL: Record<string, string> = { loc: "Hóa Lộc", quyen: "Hóa Quyền", khoa: "Hóa Khoa", ky: "Hóa Kỵ" };
const GROUP_LABEL: Record<string, string> = { mieu_vuong: "miếu vượng", dac_binh: "đắc, bình", ham: "hãm" };
const ASPECT: Record<string, string> = {
  trine: "Tam phương",
  malefic_convergence: "Sát tinh hội",
  flank: "Giáp cung",
  no_main_star: "Vô Chính Diệu",
  tuan: "Tuần",
  triet: "Triệt",
  minor_stars: "Phụ tinh",
};

const star = (id: string) => STAR_LABEL[id] ?? id;
const palace = (id: string) => PALACE_LABEL[id] ?? id;

export function factEvidence(id: string): Evidence {
  const [, a, b, c] = id.split(".");
  if (a === "transformation") return { id, label: HOA_LABEL[b] ?? b, palace: null };
  if (a === "period" && b === "yearly_transformation") return { id, label: `Lưu ${HOA_LABEL[c] ?? c}`, palace: null };
  if (a === "period" && b === "monthly") return { id, label: `Tháng ${c}`, palace: null };
  if (a === "period" && b === "decade") return { id, label: `Đại hạn ${palace(c)}`, palace: c };
  if (a === "period") return { id, label: b === "minor_limit" ? "Tiểu hạn" : "Đại hạn", palace: null };
  if (a === "body_palace") return { id, label: "Thân cư", palace: null };
  if (b in ASPECT) return { id, label: `${ASPECT[b]} ${palace(a)}`, palace: a };
  return { id, label: `${c ? "Lưu " : ""}${star(b)} · ${palace(a)}`, palace: a };
}

export function kbEvidence(key: string): Evidence {
  const parts = key.split(".");
  const [a, b, c] = parts;
  if (a === "cung") return { id: key, label: `Cung ${palace(b)}`, palace: b };
  if (a === "sao") return { id: key, label: star(b), palace: null };
  if (a === "cach") return { id: key, label: cachLabel(b), palace: null };
  if (a === "dai_han") return { id: key, label: `Đại hạn ở ${palace(b)}`, palace: b };
  if (a === "tieu_han") return { id: key, label: `Tiểu hạn ở ${palace(b)}`, palace: b };
  if (a === "han") return { id: key, label: "Cách luận hạn", palace: null };
  if (a === "han_sao") return { id: key, label: `${star(b)} vào hạn`, palace: null };
  if (a === "nghe") return { id: key, label: `Nghề hợp ${star(b)}`, palace: null };
  if (a === "than_the") return { id: key, label: `${star(b)} ở Tật Ách`, palace: "tat_ach" };
  if (a === "to_hop") return { id: key, label: `${toHopTitle(key)} · ${palace(c)}`, palace: c };
  if (parts.length === 3) return { id: key, label: `${star(a)} ${GROUP_LABEL[c] ?? c} tại ${palace(b)}`, palace: b };
  return { id: key, label: `${star(a)} tại ${palace(b)}`, palace: b };
}

/** Căn cứ của một đoạn, bỏ trùng. */
export function paragraphEvidence(claims: Claim[]): Evidence[] {
  const all = claims.flatMap((c) => [...c.fact_ids.map(factEvidence), ...c.kb_keys.map(kbEvidence)]);
  return [...new Map(all.map((e) => [e.id, e])).values()];
}
