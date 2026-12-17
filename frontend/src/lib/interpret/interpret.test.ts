import { describe, expect, it, vi } from "vitest";
import { fallbackOutput } from "./fallback";
import { cacheKey, layeredStore } from "./cache";
import { interpretSection, type Deps } from "./interpret";
import type { InterpretContext, InterpretEvent, SectionOutput } from "./types";
import { mentionedTerms, normalizeTerms, repairKbKeys, repairText, validateOutput } from "./validate";

const ctx: InterpretContext = {
  section: "overview",
  focus: { palace: "menh", branch: "than", borrowed_from: null },
  chart_hash: "abc",
  versions: { engine: "0.1", rules: "r1", kb: "k1" },
  subject: { gender: "male", age: 33, view_year: 2026, lunar_year: 1994, yin_yang: "duong_nam", nayin: "kim", cuc: "thuy_nhi", stem_branch_year: "giap_tuat" },
  limits: { ages: [1, 120], years: [1994, 2114] },
  facts: [
    { id: "f.menh.tham_lang", type: "star_in_palace", palace: "menh", star: "tham_lang" },
    { id: "f.menh.trine", type: "trine", palace: "menh", stars: ["tham_lang", "liem_trinh"] },
    { id: "f.transformation.loc", type: "transformation", transformation: "hoa_loc", host_star: "liem_trinh", palace: "quan_loc" },
  ],
  matches: [],
  kb: [
    { key: "tham_lang.menh.mieu_vuong", body: "**Tính chất:** Tham Lang miếu vượng tại Mệnh. Đa tài.\n\n**Cần lưu ý:** dễ ham vui." },
    { key: "palace.menh", body: "Cung Mệnh nói về bản chất." },
  ],
  verses: [
    {
      id: "tham_hoa_linh_tu_mo",
      text: "Tham Lang ngộ Hỏa Linh tứ mộ cung, hào phú gia tư hầu bá quý",
      source: "Tử Vi Đẩu Số Toàn Thư, tr. 33",
      gloss: "Tham Lang ở tứ mộ gặp Hỏa Tinh hoặc Linh Tinh là cách phát mạnh.",
    },
  ],
  glossary: [],
  lexicon: [
    { id: "tham_lang", kind: "star", label: "Tham Lang", aliases: ["Tham lang"], forbidden_literal: ["sói tham lam"] },
    { id: "liem_trinh", kind: "star", label: "Liêm Trinh", aliases: [], forbidden_literal: [] },
    { id: "hoa_loc", kind: "star", label: "Hóa Lộc", aliases: ["Hoá Lộc"], forbidden_literal: [] },
    { id: "loc_ton", kind: "star", label: "Lộc Tồn", aliases: [], forbidden_literal: [] },
    { id: "luu_loc_ton", kind: "star", label: "Lưu Lộc Tồn", aliases: [], forbidden_literal: [] },
    { id: "kinh_duong", kind: "star", label: "Kình Dương", aliases: [], forbidden_literal: [] },
    { id: "da_la", kind: "star", label: "Đà La", aliases: [], forbidden_literal: [] },
    { id: "hoa_tinh", kind: "star", label: "Hỏa Tinh", aliases: ["Hoả Tinh"], forbidden_literal: [] },
    { id: "sat_pha_tham", kind: "pattern", label: "Sát Phá Tham", aliases: [], forbidden_literal: [] },
    { id: "phuc_duc", kind: "star", label: "Phúc Đức", aliases: [], forbidden_literal: [] },
    { id: "phuc_duc", kind: "palace", label: "Phúc Đức", aliases: [], forbidden_literal: [] },
  ],
};

const good: SectionOutput = {
  section: "overview",
  paragraphs: [
    {
      heading: "Chính tinh tại Mệnh",
      text: "Tham lang miếu vượng tại Mệnh, có Liêm Trinh Hóa Lộc chiếu về. Từ 33 tuổi, năm 2026 là lúc nên mở rộng quan hệ.",
      claims: [{ statement: "Tham Lang miếu tại Mệnh", fact_ids: ["f.menh.tham_lang"], kb_keys: ["tham_lang.menh.mieu_vuong"] }],
    },
  ],
  co_thu: [
    {
      verse_id: "tham_hoa_linh_tu_mo",
      explanation: "Câu phú nói Tham Lang gặp Hỏa Tinh ở tứ mộ thì phát mạnh. Lá số này có Tham Lang miếu vượng tại Mệnh nhưng chưa có Hỏa Tinh đồng cung.",
    },
  ],
  summary_one_line: "Đa tài, năng động.",
};
const withVerseEntries = (co_thu: SectionOutput["co_thu"]): SectionOutput => ({ ...good, co_thu });

const withText = (text: string, claims = good.paragraphs[0].claims): SectionOutput => ({ ...good, paragraphs: [{ heading: "", text, claims }] });

describe("validateOutput", () => {
  it("bản đúng không có lỗi", () => {
    expect(validateOutput(good, ctx)).toEqual([]);
  });

  it("Mệnh chủ, Thân chủ trong fact destiny_base được nhắc tên", () => {
    const base = { id: "f.destiny_base", type: "destiny_base", palace: undefined, life_ruler: "loc_ton", body_ruler: "kinh_duong" };
    const withBase = { ...ctx, facts: [...ctx.facts, base] } as InterpretContext;
    const out = withText("Mệnh chủ Lộc Tồn, Thân chủ Kình Dương cho thấy bạn giữ của.");
    expect(validateOutput(out, ctx)).toHaveLength(2);
    expect(validateOutput(out, withBase)).toEqual([]);
  });

  it("heading cũng được kiểm như đoạn văn", () => {
    const out = { ...good, paragraphs: [{ ...good.paragraphs[0], heading: "Kình Dương tại Mệnh" }] };
    expect(validateOutput(out, ctx)).toEqual(["đoạn 1: nhắc sao Kình Dương không có trong dữ kiện"]);
  });

  it("căn cứ không có trong context", () => {
    const errs = validateOutput(withText("Mệnh tốt.", [{ statement: "x", fact_ids: ["f.menh.bia"], kb_keys: ["bia.key"] }]), ctx);
    expect(errs).toHaveLength(2);
  });

  it("nhắc sao, cách cục không có trong lá số", () => {
    expect(validateOutput(withText("Gặp Kình Dương thì xấu."), ctx)[0]).toMatch(/Kình Dương/);
    expect(validateOutput(withText("Lá số có cách Sát Phá Tham."), ctx)[0]).toMatch(/Sát Phá Tham/);
  });

  it("ưu tiên cụm dài: Lưu Lộc Tồn không bị tính là Lộc Tồn", () => {
    expect(mentionedTerms("có Lưu Lộc Tồn", ctx.lexicon, "star")).toEqual(new Set(["luu_loc_ton"]));
  });

  it("mốc tuổi, năm ngoài khoảng hạn", () => {
    expect(validateOutput(withText("Đến 150 tuổi vẫn khỏe."), ctx)).toHaveLength(1);
    expect(validateOutput(withText("Năm 1980 là năm đẹp."), ctx)).toHaveLength(1);
  });

  it("blocklist và ngôn ngữ", () => {
    expect(validateOutput(withText("Năm này dễ chết."), ctx)[0]).toMatch(/chết chóc/);
    expect(validateOutput(withText("Nên mua cổ phiếu ngay."), ctx)[0]).toMatch(/đầu tư/);
    expect(validateOutput(withText("Chắc chắn sẽ giàu."), ctx)[0]).toMatch(/tài chính/);
    expect(validateOutput(withText("Năm này nên ly hôn."), ctx)[0]).toMatch(/quyết định lớn/);
    expect(validateOutput(withText("Lá số không nói bạn có nên nghỉ việc hay không; không nên bỏ việc chỉ vì một sao."), ctx)).toEqual([]);
    expect(validateOutput(withText("Bạn nên nghỉ việc sớm."), ctx)[0]).toMatch(/quyết định lớn/);
    expect(validateOutput(withText("Nên để ý tim mạch, khám khi thấy mệt bất thường."), ctx)).toEqual([]);
    expect(validateOutput(withText("Tham Lang như sói tham lam."), ctx)[0]).toMatch(/nghĩa đen/);
    expect(validateOutput(withText("Mệnh có 貪狼."), ctx)[0]).toMatch(/chữ Hán/);
    expect(validateOutput(withText("This is the best of your life."), ctx)[0]).toMatch(/tiếng Anh/);
  });

  it("sao trong main của fact minor_stars, decade được coi là có trong dữ kiện", () => {
    const withMap = { ...ctx, facts: [...ctx.facts, { id: "f.period.decade.quan_loc", type: "decade", palace: "quan_loc", range: [24, 33], main: [{ star: "kinh_duong", brightness: "H" }], current: true }] };
    expect(validateOutput(withText("Chặng 24–33 tuổi đi qua Quan Lộc có Kình Dương."), withMap)).toEqual([]);
  });

  it("tháng âm lịch 1–12 và Lưu Hóa X chỉ khi có fact", () => {
    expect(validateOutput(withText("Tháng 13 nên đi xa."), ctx)[0]).toMatch(/tháng 13/);
    expect(validateOutput(withText("Tháng 7 nên giữ tiền."), ctx)).toEqual([]);
    expect(validateOutput(withText("Năm nay Lưu Hóa Kỵ vào Phu Thê."), ctx)[0]).toMatch(/Lưu Hóa Kỵ/);
    const yearlyCtx = { ...ctx, facts: [...ctx.facts, { id: "f.period.yearly_transformation.ky", type: "yearly_transformation", transformation: "hoa_ky", host_star: "liem_trinh", palace: "phu_the" }] };
    expect(validateOutput(withText("Năm nay Lưu Hóa Kỵ vào Phu Thê."), yearlyCtx)).toEqual([]);
  });

  it("lưu nguyệt đủ 12 tháng, hỏi đáp mở bằng Trả lời", () => {
    const month = (k: number) => ({ heading: `Tháng ${k}`, text: "Giữ sức.", claims: [] });
    const monthlyCtx = { ...ctx, section: "monthly" as const, verses: [] };
    const twelve = { ...good, section: "monthly", co_thu: [], paragraphs: [{ heading: "Bối cảnh", text: "Ổn.", claims: [] }, ...Array.from({ length: 12 }, (_, i) => month(i + 1))] };
    expect(validateOutput(twelve, monthlyCtx)).toEqual([]);
    const missing = { ...twelve, paragraphs: twelve.paragraphs.filter((p) => p.heading !== "Tháng 5").concat(month(3)) };
    expect(validateOutput(missing, monthlyCtx)).toEqual(['heading "Tháng 3" bị lặp', 'thiếu đoạn "Tháng 5"']);
    const hoi = { ...ctx, section: "ask" as const, verses: [] };
    expect(validateOutput({ ...good, section: "ask", co_thu: [] }, hoi)).toEqual(['đoạn đầu phải có heading "Trả lời"']);
    expect(validateOutput({ ...good, section: "ask", co_thu: [], paragraphs: [{ ...good.paragraphs[0], heading: "Trả lời" }] }, hoi)).toEqual([]);
  });

  it("không bắt nhầm chữ có dấu chứa từ cấm (\"chếtt\" không có; \"Tử Vi\" không phải tử vong)", () => {
    expect(validateOutput(withText("Tử Vi Đẩu Số cho thấy Mệnh vững."), ctx)).toEqual([]);
  });

  it("tên vừa là sao vừa là cung (Phúc Đức) không bị coi là nhắc sao lạ", () => {
    expect(validateOutput(withText("Cung Phúc Đức xung chiếu Tài Bạch."), ctx)).toEqual([]);
  });

  it("sao trong malefic_convergence ({star, palace}) được tính là có trong dữ kiện", () => {
    const withMalefic = { ...ctx, facts: [...ctx.facts, { id: "f.menh.malefic_convergence", type: "malefic_convergence", stars: [{ star: "kinh_duong", palace: "tai_bach" }] }] };
    expect(validateOutput(withText("Kình Dương hội chiếu."), withMalefic)).toEqual([]);
  });

  it("lộ mã đắc tính hoặc nói về dữ liệu đầu vào", () => {
    expect(validateOutput(withText("Phá Quân ở mức H."), ctx)[0]).toMatch(/mã đắc tính/);
    expect(validateOutput(withText("Tham Lang độ sáng D."), ctx)[0]).toMatch(/mã đắc tính/);
    expect(validateOutput(withText("Dữ kiện không ghi nhận Tứ Hóa ở đây."), ctx)[0]).toMatch(/dữ liệu đầu vào/);
    expect(validateOutput(withText("Theo phần tri thức đi kèm, Mệnh vững."), ctx)[0]).toMatch(/dữ liệu đầu vào/);
  });

  it("gán đắc tính cho sao lưu", () => {
    const withFlowing = { ...ctx, facts: [...ctx.facts, { id: "f.menh.da_la.flowing", type: "star_in_palace", star: "da_la", flowing: true }, { id: "f.menh.kinh_duong.flowing", type: "star_in_palace", star: "kinh_duong", flowing: true }] };
    for (const t of ["Đà La đắc lưu làm chậm việc.", "Kinh Dương hãm lưu làm lời nói sắc.", "Kình Dương lưu hãm địa.", "Lưu Đà La bình ở Mệnh."]) {
      expect(validateOutput(withText(t), withFlowing).join()).toMatch(/đắc tính cho sao lưu/);
    }
    for (const t of ["Đà La lưu cùng Hỏa Tinh đắc làm chậm việc.", "Kình Dương hãm, lưu ý lời nói.", "Kình Dương hãm lưu ý lời nói.", "Đà La lưu ở Mệnh."]) {
      expect(validateOutput(withText(t), withFlowing).join()).not.toMatch(/sao lưu/);
    }
  });

  it("đảo đắc tính đặt sau cụm sao mà sao đầu không có đắc tính", () => {
    const c = { ...ctx, facts: [...ctx.facts, { id: "f.menh.hoa_tinh", type: "star_in_palace", palace: "menh", star: "hoa_tinh", brightness: "đắc" }, { id: "x", type: "star_in_palace", star: "tham_lang", brightness: "miếu" }] };
    const fix = (t: string) => repairText(withText(t), c).paragraphs[0].text;
    expect(fix("Kình Dương và Hỏa Tinh đắc làm việc gấp.")).toBe("Hỏa Tinh đắc cùng Kình Dương làm việc gấp.");
    expect(fix("Kình Dương, Hỏa Tinh đắc.")).toBe("Hỏa Tinh đắc cùng Kình Dương.");
    expect(fix("Kình Dương, Hóa Lộc và Hỏa Tinh đắc.")).toBe("Hỏa Tinh đắc cùng Kình Dương, Hóa Lộc.");
    expect(repairText(withText("x", [{ statement: "Kình Dương, Hỏa Tinh đắc.", fact_ids: [], kb_keys: [] }]), c).paragraphs[0].claims[0].statement).toBe("Hỏa Tinh đắc cùng Kình Dương.");
    expect(fix("Hỏa Tinh đắc và Kình Dương.")).toBe("Hỏa Tinh đắc và Kình Dương.");
    expect(fix("Hỏa Tinh và Tham Lang miếu.")).toBe("Hỏa Tinh và Tham Lang miếu.");
  });

  it("Hóa nằm sai sao", () => {
    // ctx: Hóa Lộc gốc trên Liêm Trinh
    expect(validateOutput(withText("Hóa Lộc năm nay nhập Mệnh trên Tham Lang."), ctx).join()).toMatch(/Hóa Lộc không nằm trên Tham Lang; trên lá số Hóa Lộc ở trên Liêm Trinh/);
    expect(validateOutput(withText("Hóa Lộc nhập Quan Lộc trên Liêm Trinh."), ctx).join()).not.toMatch(/không nằm trên/);
    expect(validateOutput(withText("Hóa Lộc gốc và năm nay thêm Lưu Hóa Quyền trên Tham Lang."), ctx).join()).not.toMatch(/Hóa Lộc không nằm trên/);
  });

  it("đổi chữ đắc tính lệch với fact", () => {
    const c = { ...ctx, facts: [...ctx.facts, { id: "f.menh.tham_lang", type: "star_in_palace", star: "tham_lang", brightness: "M" }] };
    const fix = (t: string) => repairText(withText(t), c).paragraphs[0].text;
    expect(fix("Tham Lang đắc ở Mệnh.")).toBe("Tham Lang miếu ở Mệnh.");
    expect(fix("Tham Lang miếu ở Mệnh.")).toBe("Tham Lang miếu ở Mệnh.");
    expect(fix("Tham Lang đắc địa ở Mệnh.")).toBe("Tham Lang đắc địa ở Mệnh.");
  });

  it("bỏ kb_key không có trong kb khi claim còn căn cứ khác", () => {
    const out = withText("Tham Lang.", [{ statement: "x", fact_ids: ["f.menh.tham_lang"], kb_keys: ["star.bia", "palace.menh"] }]);
    expect(repairKbKeys(out, ctx).paragraphs[0].claims[0].kb_keys).toEqual(["palace.menh"]);
    const bare = withText("Tham Lang.", [{ statement: "x", fact_ids: [], kb_keys: ["star.bia"] }]);
    expect(repairKbKeys(bare, ctx).paragraphs[0].claims[0].kb_keys).toEqual(["star.bia"]);
  });

  it("sửa kb_key thiếu tiền tố khi chỉ có một key khớp", () => {
    const c = { ...ctx, kb: [...ctx.kb, { key: "pattern.sat_pha_tham", body: "x" }] };
    const out = withText("Tham Lang.", [{ statement: "x", fact_ids: [], kb_keys: ["sat_pha_tham", "palace.menh", "bia"] }]);
    expect(repairKbKeys(out, c).paragraphs[0].claims[0].kb_keys).toEqual(["pattern.sat_pha_tham", "palace.menh"]);
  });

  it("cổ thư luận: câu phú phải có trong danh sách, không trùng, có câu khớp thì phải chọn", () => {
    expect(validateOutput(withVerseEntries([]), ctx)[0]).toMatch(/chưa chọn câu phú/);
    expect(validateOutput(withVerseEntries([{ verse_id: "bia", explanation: "Câu phú bịa." }]), ctx)[0]).toMatch(/verse_id "bia"/);
    expect(validateOutput(withVerseEntries([good.co_thu[0], good.co_thu[0]]), ctx)[0]).toMatch(/trùng/);
    expect(validateOutput(withVerseEntries([]), { ...ctx, verses: [] })).toEqual([]);
  });

  it("lời giải câu phú được nhắc sao trong câu phú, đoạn luận thì không; vẫn qua blocklist", () => {
    expect(validateOutput(good, ctx)).toEqual([]);
    expect(validateOutput(withText("Mệnh gặp Hỏa Tinh."), ctx)[0]).toMatch(/Hỏa Tinh/);
    const bad = withVerseEntries([{ verse_id: "tham_hoa_linh_tu_mo", explanation: "Gặp Hỏa Tinh thì dễ chết." }]);
    expect(validateOutput(bad, ctx)).toEqual(["câu phú 1: tiên đoán chết chóc"]);
  });

  it("chuẩn hóa alias về label", () => {
    expect(normalizeTerms("Tham lang gặp Hoá Lộc", ctx.lexicon)).toBe("Tham Lang gặp Hóa Lộc");
  });
});

function deps(over: Partial<Deps> = {}): Deps {
  const store = new Map<string, SectionOutput>();
  return {
    model: "test-model",
    generate: vi.fn(async () => JSON.stringify(good)),
    cache: { get: async (k) => store.get(k) ?? null, set: async (k, _s, p) => void store.set(k, p) },
    allowCall: () => true,
    budgetMs: 300_000,
    ...over,
  };
}

async function run(d: Deps) {
  const events: InterpretEvent[] = [];
  for await (const e of interpretSection(ctx, {}, d)) events.push(e);
  return events;
}
const done = (events: InterpretEvent[]) => events.find((e) => e.event === "section_done")!.data as { source: string };

describe("interpretSection", () => {
  it("gọi AI, chuẩn hóa thuật ngữ, ghi cache; lần sau lấy từ cache", async () => {
    const d = deps();
    const first = await run(d);
    expect(done(first).source).toBe("ai");
    const p = first.find((e) => e.event === "paragraph")!.data as { paragraph: { text: string } };
    expect(p.paragraph.text.startsWith("Tham Lang")).toBe(true);
    // nguyên văn câu phú lấy từ KB, lời giải từ model
    expect((done(first) as unknown as { co_thu: unknown }).co_thu).toEqual([
      { id: "tham_hoa_linh_tu_mo", text: ctx.verses[0].text, source: ctx.verses[0].source, explanation: good.co_thu[0].explanation },
    ]);
    expect(done(await run(d)).source).toBe("cache");
    expect(d.generate).toHaveBeenCalledTimes(1);
  });

  it("model ghi section khác tên thì lấy theo context, không thử lại", async () => {
    const generate = vi.fn(async () => JSON.stringify({ ...good, section: "Tổng quan" }));
    const events = await run(deps({ generate }));
    expect(events.map((e) => e.event)).not.toContain("validating");
    expect(done(events).source).toBe("ai");
    expect((done(events) as unknown as { section: string }).section).toBe("overview");
  });

  it("validator trượt thì thử lại kèm lỗi, đạt thì dùng", async () => {
    const generate = vi.fn().mockResolvedValueOnce(JSON.stringify(withText("Dễ chết."))).mockResolvedValueOnce(JSON.stringify(good));
    const events = await run(deps({ generate }));
    expect(events.map((e) => e.event)).toContain("validating");
    expect(done(events).source).toBe("ai");
    const retry = generate.mock.calls[1][0];
    expect(retry.at(-1).content).toMatch(/chết chóc/);
  });

  it("trượt 3 lần → fallback từ KB, không ghi cache", async () => {
    const d = deps({ generate: vi.fn(async () => "không phải JSON") });
    const events = await run(d);
    expect(events.filter((e) => e.event === "validating")).toHaveLength(2);
    expect(done(events).source).toBe("fallback");
    expect(await d.cache.get(cacheKey(ctx, "test-model", {}))).toBeNull();
  });

  it("không có key → fallback; quá giới hạn → lỗi RATE_LIMITED", async () => {
    expect(done(await run(deps({ model: null }))).source).toBe("fallback");
    const limited = await run(deps({ allowCall: () => false }));
    expect(limited.at(-1)).toMatchObject({ event: "error", data: { code: "RATE_LIMITED" } });
  });

  it("mọi lần gọi chung một ngân sách thời gian; hết ngân sách thì không thử lại", async () => {
    let now = 0;
    const clock = vi.spyOn(Date, "now").mockImplementation(() => now);
    const generate = vi.fn(async () => {
      now += 200_000; // mỗi lần gọi mất 200 giây
      return JSON.stringify(withText("Dễ chết."));
    });
    const events = await run(deps({ generate }));
    clock.mockRestore();
    expect(generate).toHaveBeenCalledTimes(2);
    expect(generate.mock.calls.map((c) => (c as unknown[])[1])).toEqual([300_000, 100_000]);
    expect(done(events).source).toBe("fallback");
  });

  it("LLM lỗi mạng → fallback", async () => {
    const events = await run(deps({ generate: vi.fn(async () => Promise.reject(new Error("timeout"))) }));
    expect(done(events).source).toBe("fallback");
  });
});

describe("fallbackOutput", () => {
  it("ghép đoạn KB, bỏ markdown, căn cứ là kb key", () => {
    const out = fallbackOutput(ctx);
    expect(out.paragraphs[0].text).toBe("Tính chất: Tham Lang miếu vượng tại Mệnh. Đa tài. Cần lưu ý: dễ ham vui.");
    expect(out.paragraphs[0].claims[0].kb_keys).toEqual(["tham_lang.menh.mieu_vuong"]);
    expect(out.co_thu).toEqual([{ verse_id: "tham_hoa_linh_tu_mo", explanation: ctx.verses[0].gloss }]);
  });

  it("nhãn nhóm đắc tính của KB đổi thành đắc tính thật của sao trong lá số", () => {
    const out = fallbackOutput({
      ...ctx,
      facts: [
        { id: "f.menh.vu_khuc", type: "star_in_palace", palace: "menh", star: "vu_khuc", brightness: "M" },
        { id: "f.menh.thien_luong", type: "star_in_palace", palace: "menh", star: "thien_luong", brightness: "D" },
      ],
      kb: [
        { key: "vu_khuc.menh.mieu_vuong", body: "**Tính chất:** Vũ Khúc ở cung Mệnh (miếu, vượng). Cương nghị." },
        { key: "thien_luong.menh.dac_binh", body: "**Tính chất:** Thiên Lương ở cung Mệnh (đắc, bình). Hiền." },
        { key: "tham_lang.menh.mieu_vuong", body: "**Tính chất:** Tham Lang ở cung Mệnh (miếu, vượng). Đa tài." },
      ],
    });
    expect(out.paragraphs.map((p) => p.text)).toEqual([
      "Tính chất: Vũ Khúc ở cung Mệnh (miếu). Cương nghị.",
      "Tính chất: Thiên Lương ở cung Mệnh (đắc). Hiền.",
      "Tính chất: Tham Lang ở cung Mệnh (miếu, vượng). Đa tài.",
    ]);
  });
});

describe("cacheKey", () => {
  it("đổi model, version hay user context thì đổi key", () => {
    const base = cacheKey(ctx, "m1", {});
    expect(cacheKey(ctx, "m2", {})).not.toBe(base);
    expect(cacheKey({ ...ctx, versions: { ...ctx.versions, kb: "k2" } }, "m1", {})).not.toBe(base);
    expect(cacheKey(ctx, "m1", { occupation: "kỹ sư" })).not.toBe(base);
    expect(cacheKey(ctx, "m1", {})).toBe(base);
  });
});

describe("fallbackOutput theo section", () => {
  it("lưu nguyệt ghép 12 tháng từ fact", () => {
    const facts = [
      ...Array.from({ length: 12 }, (_, i) => ({ id: `f.period.monthly.${i + 1}`, type: "monthly", month: i + 1, palace: i ? "tai_bach" : "menh" })),
      { id: "f.menh.tham_lang", type: "star_in_palace", palace: "menh", star: "tham_lang", kind: "main", flowing: false },
    ];
    const out = fallbackOutput({ ...ctx, section: "monthly", facts, verses: [] });
    expect(out.paragraphs).toHaveLength(12);
    expect(out.paragraphs[0].heading).toBe("Tháng 1");
    expect(out.paragraphs[0].text).toMatch(/^Tháng 1 rơi vào cung Mệnh \(Tham Lang\)\. Cung Mệnh nói về bản chất\./);
    expect(out.paragraphs[0].claims[0]).toEqual({ statement: out.paragraphs[0].text, fact_ids: ["f.period.monthly.1"], kb_keys: ["palace.menh"] });
    expect(validateOutput(out, { ...ctx, section: "monthly", facts, verses: [] })).toEqual([]);
  });
});

describe("layeredStore", () => {
  it("Postgres lỗi vẫn trả bản đã lưu trong bộ nhớ; đọc được từ Postgres thì nhớ lại", async () => {
    const mem = new Map<string, SectionOutput>();
    const memory = { get: async (k: string) => mem.get(k) ?? null, set: async (k: string, _s: string, p: SectionOutput) => void mem.set(k, p) };
    const pg = { get: vi.fn(async () => good), set: vi.fn(async () => { throw new Error("ECONNREFUSED"); }) };
    const store = layeredStore(memory, pg);
    expect(await store.get("a")).toEqual(good); // từ Postgres
    expect(await store.get("a")).toEqual(good); // lần hai từ bộ nhớ
    expect(pg.get).toHaveBeenCalledTimes(1);
    await expect(store.set("b", "overview", good, {})).rejects.toThrow("ECONNREFUSED");
    expect(await store.get("b")).toEqual(good); // bộ nhớ đã giữ dù Postgres lỗi
  });
});
