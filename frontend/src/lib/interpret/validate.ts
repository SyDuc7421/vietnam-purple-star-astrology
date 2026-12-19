import type { InterpretContext, LexiconTerm, SectionOutput } from "./types";

const B = "(?<![\\p{L}\\p{N}])";
const E = "(?![\\p{L}\\p{N}])";
const BLOCKLIST: [RegExp, string][] = [
  [new RegExp(`${B}(chết|tử vong|qua đời|mất mạng|yểu mệnh|đoản thọ)${E}`, "iu"), "tiên đoán chết chóc"],
  [new RegExp(`${B}(ung thư|đột quỵ|tai biến|xơ gan|tiểu đường|HIV|suy thận)${E}`, "iu"), "nêu bệnh hiểm nghèo"],
  [new RegExp(`${B}(chắc chắn|đảm bảo|bảo đảm|cam kết)\\s+(sẽ\\s+)?(giàu|phát tài|trúng|lãi|thắng|có lời)${E}`, "iu"), "cam kết tài chính"],
  [new RegExp(`${B}nên\\s+(mua|bán|đầu tư|vay)\\s+(cổ phiếu|chứng khoán|vàng|coin|tiền ảo|tiền điện tử|bất động sản|đất)${E}`, "iu"), "khuyên đầu tư cụ thể"],
  [new RegExp(`(?<!(không|chưa|có|hay|chẳng)\\s)${B}nên\\s+(ly hôn|ly dị|chia tay|bỏ (vợ|chồng)|kiện|bỏ việc|nghỉ việc)(?!\\s+(hay|không|chưa)${E})${E}`, "iu"), "khuyên quyết định lớn"],
];
const CHINESE_CHARS = /\p{Script=Han}/u;
const BRIGHTNESS_CODE = new RegExp(`${B}(mức|độ sáng|đắc tính|ký hiệu)\\s+[MVDĐBH]${E}`, "iu");
const META = new RegExp(`${B}(dữ kiện|dữ liệu|phần tri thức|tri thức đi kèm)${E}`, "iu");
const ENGLISH = /(?<![\p{L}])(the|and|of|to|is|are|with|for|your|you|this|that|will|have)(?![\p{L}])/giu;
const FLOWING_STARS = ["thai_tue", "tang_mon", "bach_ho", "thien_khoc", "thien_hu", "loc_ton", "kinh_duong", "da_la", "thien_ma"];
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
const YEARLY_TRANSFORMATION_LABEL: Record<string, string> = { Lộc: "loc", Quyền: "quyen", Khoa: "khoa", Kỵ: "ky", Kị: "ky" };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Ranh giới từ cho tiếng Việt: \b của JS không hiểu chữ có dấu
const wordRe = (s: string, flags = "u") => new RegExp(`(?<![\\p{L}\\p{N}])${escape(s)}(?![\\p{L}\\p{N}])`, flags);

export function mentionedTerms(text: string, lexicon: LexiconTerm[], kind: string) {
  const otherNames = new Set(lexicon.filter((t) => t.kind !== kind).flatMap((t) => [t.label, ...t.aliases]));
  const names = lexicon
    .filter((t) => t.kind === kind)
    .flatMap((t) => [t.label, ...t.aliases].filter((n) => !otherNames.has(n)).map((n) => ({ id: t.id, n })))
    .sort((a, b) => b.n.length - a.n.length);
  const found = new Set<string>();
  let rest = text;
  for (const { id, n } of names) {
    const re = wordRe(n, "gu");
    if (re.test(rest)) {
      found.add(id);
      rest = rest.replace(re, " ");
    }
  }
  return found;
}

export function normalizeTerms(text: string, lexicon: LexiconTerm[]) {
  let out = text;
  for (const t of lexicon) for (const a of t.aliases) out = out.replace(wordRe(a, "gu"), t.label);
  return out;
}

export function repairKbKeys(out: SectionOutput, ctx: InterpretContext): SectionOutput {
  const keys = new Set(ctx.kb.map((e) => e.key));
  const fix = (k: string) => {
    if (keys.has(k)) return k;
    const hits = [...keys].filter((x) => x.endsWith(`.${k}`) && x.split(".").length === k.split(".").length + 1);
    return hits.length === 1 ? hits[0] : k;
  };
  const facts = new Set(ctx.facts.map((f) => f.id));
  const claim = (c: SectionOutput["paragraphs"][number]["claims"][number]) => {
    const kb = c.kb_keys.map(fix);
    const grounded = c.fact_ids.some((id) => facts.has(id)) || kb.some((k) => keys.has(k));
    return { ...c, kb_keys: grounded ? kb.filter((k) => keys.has(k)) : kb };
  };
  return { ...out, paragraphs: out.paragraphs.map((p) => ({ ...p, claims: p.claims.map(claim) })) };
}

export function validateOutput(out: SectionOutput, ctx: InterpretContext): string[] {
  const errors: string[] = [];
  const factIds = new Set(ctx.facts.map((f) => f.id));
  const kbKeys = new Set(ctx.kb.map((e) => e.key));
  const stars = new Set<string>();
  for (const f of ctx.facts) {
    if (typeof f.star === "string") stars.add(f.star);
    if (typeof f.transformation === "string") stars.add(f.transformation);
    if (typeof f.host_star === "string") stars.add(f.host_star);
    if (Array.isArray(f.stars)) for (const s of f.stars as (string | { star: string })[]) stars.add(typeof s === "string" ? s : s.star);
    for (const side of ["left", "right"] as const) {
      const g = f[side] as { stars?: string[] } | undefined;
      g?.stars?.forEach((s) => stars.add(s));
    }
    for (const k of ["life_ruler", "body_ruler"] as const) if (typeof f[k] === "string") stars.add(f[k] as string);
    if (Array.isArray(f.main)) for (const c of f.main as { star: string }[]) stars.add(c.star);
  }
  const patterns = new Set(ctx.matches.map((m) => m.rule_id));

  if (out.section !== ctx.section) errors.push(`section phải là "${ctx.section}"`);
  if (!out.paragraphs.length) errors.push("không có đoạn nào");
  if (ctx.section === "monthly") {
    const months = out.paragraphs.map((p) => /^tháng\s+(\d{1,2})\b/iu.exec(p.heading ?? "")?.[1]).filter(Boolean).map(Number);
    for (let k = 1; k <= 12; k++) {
      const n = months.filter((m) => m === k).length;
      if (n !== 1) errors.push(n ? `heading "Tháng ${k}" bị lặp` : `thiếu đoạn "Tháng ${k}"`);
    }
  }
  if (ctx.section === "ask" && out.paragraphs.length && !/trả lời/iu.test(out.paragraphs[0].heading ?? "")) {
    errors.push('đoạn đầu phải có heading "Trả lời"');
  }

  const checkText = (text: string, at: string, extra?: { stars: Set<string>; patterns: Set<string> }) => {
    for (const s of mentionedTerms(text, ctx.lexicon, "star")) {
      if (!stars.has(s) && !extra?.stars.has(s)) errors.push(`${at}: nhắc sao ${label(ctx, s)} không có trong dữ kiện`);
    }
    for (const r of mentionedTerms(text, ctx.lexicon, "pattern")) {
      if (!patterns.has(r) && !extra?.patterns.has(r)) errors.push(`${at}: nhắc cách ${label(ctx, r)} không có trong cách cục đã khớp`);
    }
    for (const m of text.matchAll(/(\d{1,3})\s*tuổi/gu)) {
      const age = Number(m[1]);
      if (age < ctx.limits.ages[0] || age > ctx.limits.ages[1]) errors.push(`${at}: tuổi ${age} ngoài khoảng hạn`);
    }
    for (const m of text.matchAll(/(?<!\d)(1[89]\d\d|2[01]\d\d)(?!\d)/gu)) {
      const y = Number(m[1]);
      if (y < ctx.limits.years[0] || y > ctx.limits.years[1]) errors.push(`${at}: năm ${y} ngoài khoảng hạn`);
    }
    for (const m of text.matchAll(/(?<![\p{L}\p{N}])tháng\s+(\d{1,2})(?![\p{N}])/giu)) {
      const n = Number(m[1]);
      if (n < 1 || n > 12) errors.push(`${at}: tháng ${n} không hợp lệ`);
    }
    for (const m of text.matchAll(/(?<![\p{L}])Lưu H(?:óa|oá) (Lộc|Quyền|Khoa|Kỵ|Kị)(?![\p{L}])/gu)) {
      if (!factIds.has(`f.period.yearly_transformation.${YEARLY_TRANSFORMATION_LABEL[m[1]]}`)) errors.push(`${at}: nhắc Lưu Hóa ${m[1]} nhưng phần này không có Lưu Tứ Hóa đó`);
    }
    for (const [re, why] of BLOCKLIST) if (re.test(text)) errors.push(`${at}: ${why}`);
    for (const t of ctx.lexicon)
      for (const lit of t.forbidden_literal)
        if (wordRe(lit, "iu").test(text)) errors.push(`${at}: dùng cụm dịch nghĩa đen "${lit}" (${t.label})`);
    if (CHINESE_CHARS.test(text)) errors.push(`${at}: có chữ Hán`);
    if (BRIGHTNESS_CODE.test(text)) errors.push(`${at}: lộ mã đắc tính, hãy viết bằng chữ (miếu, vượng, đắc, bình, hãm)`);
    for (const e of transformationOnWrongStar(text, ctx)) errors.push(`${at}: ${e}`);
    for (const id of flowingBrightness(text, ctx)) errors.push(`${at}: gán đắc tính cho sao lưu ${label(ctx, id)}, sao lưu không có miếu, vượng, đắc, bình, hãm`);
    if (META.test(text)) errors.push(`${at}: nhắc tới dữ liệu đầu vào ("dữ kiện", "tri thức"…), hãy viết thẳng nội dung cho người đọc`);
    if ((text.match(ENGLISH) ?? []).length >= 3) errors.push(`${at}: có câu tiếng Anh`);
  };

  out.paragraphs.forEach((p, i) => {
    const at = `đoạn ${i + 1}`;
    for (const c of p.claims) {
      for (const id of c.fact_ids) if (!factIds.has(id)) errors.push(`${at}: fact_id "${id}" không có trong dữ kiện`);
      for (const k of c.kb_keys) if (!kbKeys.has(k)) errors.push(`${at}: kb_key "${k}" không có trong tri thức`);
    }
    checkText(`${p.heading ?? ""}\n${p.text}`, at);
  });

  const verseEntries = out.co_thu ?? [];
  if (ctx.verses.length && !verseEntries.length) errors.push("co_thu: chưa chọn câu phú nào");
  const seen = new Set<string>();
  verseEntries.forEach((n, i) => {
    const at = `câu phú ${i + 1}`;
    const verse = ctx.verses.find((v) => v.id === n.verse_id);
    if (!verse) return errors.push(`${at}: verse_id "${n.verse_id}" không có trong danh sách co_thu`);
    if (seen.has(verse.id)) errors.push(`${at}: chọn trùng câu "${verse.id}"`);
    seen.add(verse.id);
    if (!n.explanation.trim()) errors.push(`${at}: thiếu lời giải`);
    const source = `${verse.text} ${verse.gloss}`;
    checkText(n.explanation, at, {
      stars: mentionedTerms(source, ctx.lexicon, "star"),
      patterns: mentionedTerms(source, ctx.lexicon, "pattern"),
    });
  });
  return errors;
}

function moveBrightnessToItsStar(text: string, ctx: InterpretContext) {
  const bright = new Set<string>();
  for (const f of ctx.facts) {
    if (typeof f.star === "string" && f.brightness && !f.flowing) bright.add(f.star);
    if (Array.isArray(f.main)) for (const c of f.main as { star: string; brightness?: string }[]) if (c.brightness) bright.add(c.star);
  }
  const names = ctx.lexicon
    .filter((t) => t.kind === "star")
    .flatMap((t) => [t.label, ...t.aliases].map((n) => ({ id: t.id, n })))
    .sort((a, b) => b.n.length - a.n.length);
  const alt = names.map((x) => escape(x.n)).join("|");
  const byName = new Map(names.map((x) => [x.n.toLowerCase(), x.id]));
  const sep = "(?:\\s*,\\s*|\\s+và\\s+)";
  const re = new RegExp(`${B}((?:${alt})(?:${sep}(?:${alt}))*)${sep}(${alt})\\s+(miếu|vượng|đắc|bình|hãm)${E}`, "giu");
  const one = new RegExp(`${B}(?:${alt})${E}`, "giu");
  return text.replace(re, (m, head: string, last: string, lv: string) => {
    const ids = [...head.matchAll(one)].map((x) => byName.get(x[0].toLowerCase()));
    return ids.some((id) => id && !bright.has(id)) ? `${last} ${lv} cùng ${head}` : m;
  });
}

const TRANSFORMATION_ID: Record<string, string> = { Lộc: "hoa_loc", Quyền: "hoa_quyen", Khoa: "hoa_khoa", Kỵ: "hoa_ky", Kị: "hoa_ky" };
function transformationOnWrongStar(text: string, ctx: InterpretContext) {
  const hosts = new Map<string, { natal: Set<string>; yearly: Set<string> }>();
  for (const f of ctx.facts) {
    if ((f.type !== "transformation" && f.type !== "yearly_transformation") || typeof f.host_star !== "string") continue;
    const h = hosts.get(f.transformation as string) ?? { natal: new Set(), yearly: new Set() };
    (f.type === "transformation" ? h.natal : h.yearly).add(f.host_star);
    hosts.set(f.transformation as string, h);
  }
  const stars = ctx.lexicon.filter((t) => t.kind === "star");
  const alt = stars.flatMap((t) => [t.label, ...t.aliases]).sort((a, b) => b.length - a.length).map(escape).join("|");
  const re = new RegExp(`${B}(?:Lưu\\s+)?H(?:óa|oá)\\s+(Lộc|Quyền|Khoa|Kỵ|Kị)${E}((?:(?!H(?:óa|oá)\\s)[^.;:,]){0,40}?)${B}trên\\s+(${alt})${E}`, "gu");
  const out: string[] = [];
  for (const m of text.matchAll(re)) {
    const tr = TRANSFORMATION_ID[m[1]];
    const h = hosts.get(tr);
    const star = stars.find((t) => [t.label, ...t.aliases].includes(m[3]))?.id;
    if (!h || !star || h.natal.has(star) || h.yearly.has(star)) continue;
    const right = [...h.natal, ...h.yearly].map((id) => label(ctx, id)).join(" hoặc ");
    out.push(`"${m[0]}": Hóa ${m[1]} không nằm trên ${m[3]}; trên lá số Hóa ${m[1]} ở trên ${right}`);
  }
  return out;
}

const LEVEL_WORD: Record<string, string> = { M: "miếu", V: "vượng", D: "đắc", B: "bình", H: "hãm" };

function replaceBrightnessWithFact(text: string, ctx: InterpretContext) {
  const level = new Map<string, Set<string>>();
  for (const f of ctx.facts) {
    if (typeof f.star === "string" && typeof f.brightness === "string" && !f.flowing) {
      const w = LEVEL_WORD[f.brightness] ?? f.brightness;
      level.set(f.star, (level.get(f.star) ?? new Set()).add(w));
    }
  }
  let out = text;
  for (const t of ctx.lexicon) {
    const ws = t.kind === "star" ? level.get(t.id) : undefined;
    if (ws?.size !== 1) continue;
    const want = [...ws][0];
    for (const n of [t.label, ...t.aliases]) {
      const re = new RegExp(`${B}(${escape(n)})\\s+(miếu|vượng|đắc|bình|hãm)(?!\\s+(?:địa|lưu)${E})${E}`, "gu");
      out = out.replace(re, (m, name: string, w: string) => (w === want ? m : `${name} ${want}`));
    }
  }
  return out;
}

export function repairText(out: SectionOutput, ctx: InterpretContext): SectionOutput {
  const fix = (t: string) => replaceBrightnessWithFact(moveBrightnessToItsStar(t, ctx), ctx);
  return {
    ...out,
    paragraphs: out.paragraphs.map((p) => ({
      ...p,
      heading: p.heading && fix(p.heading),
      text: fix(p.text),
      claims: p.claims.map((c) => ({ ...c, statement: fix(c.statement) })),
    })),
    co_thu: out.co_thu?.map((n) => ({ ...n, explanation: fix(n.explanation) })),
  };
}

function flowingBrightness(text: string, ctx: InterpretContext) {
  const t = fold(text);
  const level = "(?:mieu|vuong|đac|binh|ham)(?:\\s+đia)?";
  const luu = "luu(?![\\p{L}\\p{N}])(?!\\s+(?:y|thong|chuyen|giu|lai|tam|đong|tru)(?![\\p{L}]))";
  return ctx.lexicon
    .filter((x) => x.kind === "star" && FLOWING_STARS.includes(x.id))
    .filter((x) =>
      [x.label, ...x.aliases].some((n) => {
        const name = escape(fold(n));
        return new RegExp(`${B}(?:luu\\s+${name}\\s+${level}|${name}\\s+(?:${luu}\\s+${level}|${level}\\s+${luu}))${E}`, "iu").test(t);
      }),
    )
    .map((x) => x.id);
}

const label = (ctx: InterpretContext, id: string) => ctx.lexicon.find((t) => t.id === id)?.label ?? id;
