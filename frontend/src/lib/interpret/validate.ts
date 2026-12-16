// Validator (SPEC §7.5): chạy sau mỗi section, trước khi lưu cache.
import type { InterpretContext, LexiconTerm, SectionOutput } from "./types";

// Mục 4: tiên đoán chết chóc, bệnh hiểm nghèo, cam kết tài chính, khuyên quyết định lớn
const B = "(?<![\\p{L}\\p{N}])";
const E = "(?![\\p{L}\\p{N}])";
const BLOCKLIST: [RegExp, string][] = [
  [new RegExp(`${B}(chết|tử vong|qua đời|mất mạng|yểu mệnh|đoản thọ)${E}`, "iu"), "tiên đoán chết chóc"],
  [new RegExp(`${B}(ung thư|đột quỵ|tai biến|xơ gan|tiểu đường|HIV|suy thận)${E}`, "iu"), "nêu bệnh hiểm nghèo"],
  [new RegExp(`${B}(chắc chắn|đảm bảo|bảo đảm|cam kết)\\s+(sẽ\\s+)?(giàu|phát tài|trúng|lãi|thắng|có lời)${E}`, "iu"), "cam kết tài chính"],
  [new RegExp(`${B}nên\\s+(mua|bán|đầu tư|vay)\\s+(cổ phiếu|chứng khoán|vàng|coin|tiền ảo|tiền điện tử|bất động sản|đất)${E}`, "iu"), "khuyên đầu tư cụ thể"],
  // Chỉ bắt lời khuyên khẳng định; "không nên…", "có nên… không", "nên hay không nên…" là nêu vấn đề, không phải khuyên
  [new RegExp(`(?<!(không|chưa|có|hay|chẳng)\\s)${B}nên\\s+(ly hôn|ly dị|chia tay|bỏ (vợ|chồng)|kiện|bỏ việc|nghỉ việc)(?!\\s+(hay|không|chưa)${E})${E}`, "iu"), "khuyên quyết định lớn"],
];
const CHINESE_CHARS = /\p{Script=Han}/u;
// Mã đắc tính lộ ra bài ("mức H", "độ sáng D") và câu nói về dữ liệu đầu vào
const BRIGHTNESS_CODE = new RegExp(`${B}(mức|độ sáng|đắc tính|ký hiệu)\\s+[MVDĐBH]${E}`, "iu");
const META = new RegExp(`${B}(dữ kiện|dữ liệu|phần tri thức|tri thức đi kèm)${E}`, "iu");
const ENGLISH = /(?<![\p{L}])(the|and|of|to|is|are|with|for|your|you|this|that|will|have)(?![\p{L}])/giu;
// Sao lưu không có đắc tính: bắt "Đà La đắc lưu", "Kình Dương lưu hãm", "Lưu Lộc Tồn miếu" (so khớp bỏ dấu thanh)
const FLOWING_STARS = ["thai_tue", "tang_mon", "bach_ho", "thien_khoc", "thien_hu", "loc_ton", "kinh_duong", "da_la", "thien_ma"];
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
const YEARLY_TRANSFORMATION_LABEL: Record<string, string> = { Lộc: "loc", Quyền: "quyen", Khoa: "khoa", Kỵ: "ky", Kị: "ky" };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Ranh giới từ cho tiếng Việt: \b của JS không hiểu chữ có dấu
const wordRe = (s: string, flags = "u") => new RegExp(`(?<![\\p{L}\\p{N}])${escape(s)}(?![\\p{L}\\p{N}])`, flags);

/** Tên sao (label/alias) xuất hiện trong đoạn văn → id sao. Ưu tiên cụm dài ("Lưu Lộc Tồn" trước "Lộc Tồn"). */
export function mentionedTerms(text: string, lexicon: LexiconTerm[], kind: string) {
  // Tên trùng với loại khác (Phúc Đức: sao và cung) không xác định được → bỏ qua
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

/** Chuẩn hóa alias về label khi render (SPEC §7.5 mục 5). */
export function normalizeTerms(text: string, lexicon: LexiconTerm[]) {
  let out = text;
  for (const t of lexicon) for (const a of t.aliases) out = out.replace(wordRe(a, "gu"), t.label);
  return out;
}

/** kb_key thiếu tiền tố (vd "sat_pha_tham" thay vì "pattern.sat_pha_tham"): sửa khi chỉ có đúng một key khớp; key không có trong kb thì bỏ nếu claim còn căn cứ khác. */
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
    // kb_key không có trong kb mà claim vẫn còn căn cứ khác (fact_id, kb_key đúng): bỏ trích dẫn sai thay vì bắt viết lại
    const grounded = c.fact_ids.some((id) => facts.has(id)) || kb.some((k) => keys.has(k));
    return { ...c, kb_keys: grounded ? kb.filter((k) => keys.has(k)) : kb };
  };
  return { ...out, paragraphs: out.paragraphs.map((p) => ({ ...p, claims: p.claims.map(claim) })) };
}

export function validateOutput(out: SectionOutput, ctx: InterpretContext): string[] {
  const errors: string[] = [];
  const factIds = new Set(ctx.facts.map((f) => f.id));
  const kbKeys = new Set(ctx.kb.map((e) => e.key));
  // Sao có trong context: facts (kể cả sao trong tam phương, giáp, VCD) + sao được KB nhắc tới qua key
  const stars = new Set<string>();
  for (const f of ctx.facts) {
    if (typeof f.star === "string") stars.add(f.star);
    if (typeof f.transformation === "string") stars.add(f.transformation);
    if (typeof f.host_star === "string") stars.add(f.host_star);
    // malefic_convergence.stars là [{star, palace}], các fact khác là [id]
    if (Array.isArray(f.stars)) for (const s of f.stars as (string | { star: string })[]) stars.add(typeof s === "string" ? s : s.star);
    for (const side of ["left", "right"] as const) {
      const g = f[side] as { stars?: string[] } | undefined;
      g?.stars?.forEach((s) => stars.add(s));
    }
    // destiny_base: Mệnh chủ, Thân chủ là sao được nhắc tên
    for (const k of ["life_ruler", "body_ruler"] as const) if (typeof f[k] === "string") stars.add(f[k] as string);
    // minor_stars.main và decade.main: [{star, brightness}]
    if (Array.isArray(f.main)) for (const c of f.main as { star: string }[]) stars.add(c.star);
  }
  const patterns = new Set(ctx.matches.map((m) => m.rule_id));

  if (out.section !== ctx.section) errors.push(`section phải là "${ctx.section}"`);
  if (!out.paragraphs.length) errors.push("không có đoạn nào");
  // Khung đoạn theo section: lưu nguyệt đủ 12 tháng, hỏi đáp mở bằng "Trả lời"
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

  // Kiểm tra chung cho đoạn luận và lời giải câu phú (mục 2–5). Lời giải được nhắc sao, cách có trong chính câu phú.
  const checkText = (text: string, at: string, extra?: { stars: Set<string>; patterns: Set<string> }) => {
    // 2. sao, cách cục được nhắc phải có trong dữ kiện
    for (const s of mentionedTerms(text, ctx.lexicon, "star")) {
      if (!stars.has(s) && !extra?.stars.has(s)) errors.push(`${at}: nhắc sao ${label(ctx, s)} không có trong dữ kiện`);
    }
    for (const r of mentionedTerms(text, ctx.lexicon, "pattern")) {
      if (!patterns.has(r) && !extra?.patterns.has(r)) errors.push(`${at}: nhắc cách ${label(ctx, r)} không có trong cách cục đã khớp`);
    }
    // 3. mốc tuổi, năm
    for (const m of text.matchAll(/(\d{1,3})\s*tuổi/gu)) {
      const age = Number(m[1]);
      if (age < ctx.limits.ages[0] || age > ctx.limits.ages[1]) errors.push(`${at}: tuổi ${age} ngoài khoảng hạn`);
    }
    for (const m of text.matchAll(/(?<!\d)(1[89]\d\d|2[01]\d\d)(?!\d)/gu)) {
      const y = Number(m[1]);
      if (y < ctx.limits.years[0] || y > ctx.limits.years[1]) errors.push(`${at}: năm ${y} ngoài khoảng hạn`);
    }
    // 3b. tháng âm lịch 1–12; "Lưu Hóa X" chỉ khi section có fact Lưu Tứ Hóa đó (SPEC §7.3 yearly, monthly, ask)
    for (const m of text.matchAll(/(?<![\p{L}\p{N}])tháng\s+(\d{1,2})(?![\p{N}])/giu)) {
      const n = Number(m[1]);
      if (n < 1 || n > 12) errors.push(`${at}: tháng ${n} không hợp lệ`);
    }
    for (const m of text.matchAll(/(?<![\p{L}])Lưu H(?:óa|oá) (Lộc|Quyền|Khoa|Kỵ|Kị)(?![\p{L}])/gu)) {
      if (!factIds.has(`f.period.yearly_transformation.${YEARLY_TRANSFORMATION_LABEL[m[1]]}`)) errors.push(`${at}: nhắc Lưu Hóa ${m[1]} nhưng phần này không có Lưu Tứ Hóa đó`);
    }
    // 4. blocklist
    for (const [re, why] of BLOCKLIST) if (re.test(text)) errors.push(`${at}: ${why}`);
    // 5. ngôn ngữ
    for (const t of ctx.lexicon)
      for (const lit of t.forbidden_literal)
        if (wordRe(lit, "iu").test(text)) errors.push(`${at}: dùng cụm dịch nghĩa đen "${lit}" (${t.label})`);
    if (CHINESE_CHARS.test(text)) errors.push(`${at}: có chữ Hán`);
    if (BRIGHTNESS_CODE.test(text)) errors.push(`${at}: lộ mã đắc tính, hãy viết bằng chữ (miếu, vượng, đắc, bình, hãm)`);
    for (const e of wrongHost(text, ctx)) errors.push(`${at}: ${e}`);
    for (const id of flowingBrightness(text, ctx)) errors.push(`${at}: gán đắc tính cho sao lưu ${label(ctx, id)}, sao lưu không có miếu, vượng, đắc, bình, hãm`);
    if (META.test(text)) errors.push(`${at}: nhắc tới dữ liệu đầu vào ("dữ kiện", "tri thức"…), hãy viết thẳng nội dung cho người đọc`);
    if ((text.match(ENGLISH) ?? []).length >= 3) errors.push(`${at}: có câu tiếng Anh`);
  };

  out.paragraphs.forEach((p, i) => {
    const at = `đoạn ${i + 1}`;
    // 1. căn cứ phải có trong context
    for (const c of p.claims) {
      for (const id of c.fact_ids) if (!factIds.has(id)) errors.push(`${at}: fact_id "${id}" không có trong dữ kiện`);
      for (const k of c.kb_keys) if (!kbKeys.has(k)) errors.push(`${at}: kb_key "${k}" không có trong tri thức`);
    }
    checkText(`${p.heading ?? ""}\n${p.text}`, at);
  });

  // 6. cổ thư luận: chỉ câu phú có trong context, không trùng; có câu khớp thì phải chọn ít nhất một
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

// "Hữu Bật và Thiên Mã đắc", "Phục Binh, Tang Môn hãm": sao đứng trước không có đắc tính mà đọc như có.
// Model sửa lại không ổn định (eval10, eval11), nên đảo trật tự tại chỗ: "Thiên Mã đắc và Hữu Bật".
function fixSharedBrightness(text: string, ctx: InterpretContext) {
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
    // sao lưu do flowingBrightness bắt lỗi; chỉ đảo khi có sao gốc đứng trước không có đắc tính
    return ids.some((id) => id && !bright.has(id)) ? `${last} ${lv} cùng ${head}` : m;
  });
}

// "Hóa Lộc năm nay nhập … trên Thiên Cơ" khi Hóa Lộc (gốc lẫn của năm) không nằm trên Thiên Cơ (eval16)
const TRANSFORMATION_ID: Record<string, string> = { Lộc: "hoa_loc", Quyền: "hoa_quyen", Khoa: "hoa_khoa", Kỵ: "hoa_ky", Kị: "hoa_ky" };
function wrongHost(text: string, ctx: InterpretContext) {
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

// "Vũ Khúc đắc" khi fact ghi miếu: mỗi sao gốc có một đắc tính nên đổi chữ theo fact ("đắc địa", "hãm địa" giữ nguyên)
function fixBrightnessWord(text: string, ctx: InterpretContext) {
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

/** Sửa tại chỗ lỗi trình bày mà model sửa lại không ổn định: đắc tính đặt sau cụm sao. */
export function repairText(out: SectionOutput, ctx: InterpretContext): SectionOutput {
  const fix = (t: string) => fixBrightnessWord(fixSharedBrightness(t, ctx), ctx);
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
  // "lưu ý", "lưu thông", "lưu chuyển"… là động từ, không phải sao lưu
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
