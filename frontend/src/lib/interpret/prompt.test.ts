import { describe, expect, it } from "vitest";
import { buildUserPrompt } from "./prompt";
import type { InterpretContext } from "./types";

describe("buildUserPrompt", () => {
  it("đổi mã đắc tính sang chữ, bỏ branch; câu phú gửi kèm gloss, không kèm nguồn", () => {
    const ctx = {
      section: "tong_quan",
      focus: { palace: "menh", branch: "suu", vcd_from: null },
      subject: { gender: "male", age: 25, view_year: 2026 },
      limits: { ages: [1, 120], years: [2002, 2122] },
      facts: [{ id: "f.menh.vu_khuc", type: "star_in_palace", palace: "menh", branch: "suu", star: "vu_khuc", brightness: "M" }],
      matches: [],
      kb: [],
      verses: [{ id: "v1", text: "Vũ Khúc miếu viên, uy danh hách hách", source: "Tử Vi Đẩu Số Toàn Thư, tr. 27", gloss: "…" }],
      glossary: [],
    } as unknown as InterpretContext;
    const data = JSON.parse(buildUserPrompt(ctx, {}));
    expect(data.co_thu).toEqual([{ id: "v1", text: "Vũ Khúc miếu viên, uy danh hách hách", gloss: "…" }]);
    expect(data.facts[0]).toEqual({ id: "f.menh.vu_khuc", type: "star_in_palace", palace: "menh", star: "vu_khuc", brightness: "miếu" });
  });
});
