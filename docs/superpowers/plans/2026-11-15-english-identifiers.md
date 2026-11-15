# English Identifiers Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Đổi mọi định danh cấu trúc tiếng Việt (thư mục, file, hàm, biến, type fact, field JSON, id fact, id section, key KB, DSL rule, key gửi model, route web) sang tiếng Anh. Id miền (sao, cung, can chi, cách cục, Hóa, nạp âm, ngũ hành, Tuần/Triệt, mức đắc tính) giữ slug Việt.

**Architecture:**
- Đổi theo từng lớp contract, từ trong ra ngoài: tên nội bộ engine → JSON lá số → facts, section, prompt → KB → DSL rule → route frontend → docs và eval.
- Mỗi task đổi cả hai phía của contract (engine, frontend, tools) trong cùng một commit, để test luôn xanh.
- Một test guard (`engine/tests/test_naming.py`) chứa danh sách tên cũ theo từng lớp. Lớp nào chưa làm thì để `xfail(strict=True)`. Task nào xong lớp của mình thì bật lớp đó thành test thường.
- Mỗi lớp còn có test contract kiểm trực tiếp output của engine (key, type, giá trị enum).

**Tech Stack:** Python 3 + FastAPI + pytest (`uv`), Next.js 16 + vitest + TypeScript (`pnpm`), KB markdown/yaml.

**Spec:** `docs/decisions/012-english-identifiers.md` (bảng đối chiếu, người dùng đã duyệt 2026-11-15).

## Global Constraints

- Tên mới lấy đúng theo bảng ở decision 012. Tên nào bảng không có thì đặt tiếng Anh cùng kiểu, rồi ghi vào ledger dưới dạng `Ruling:` và thêm dòng đó vào bảng ở Task 8.
- Giữ nguyên: comment, docs, commit message, chuỗi mô tả test vitest (`it("…")`), chữ trên giao diện, nội dung KB, nội dung prompt (chỉ đổi tên field mà prompt nhắc), `engine/src/tuvi_engine/lasotuvi/` (vendored), tên file golden.
- **Cấm thay thế mù bằng tìm-thay.** Nhiều tên cấu trúc trùng với id miền:
  - `hoi`: section hỏi đáp, nhưng cũng là địa chi Hợi;
  - `than`: cung Thân, nhưng cũng là địa chi Thân;
  - `giap`: giáp cung, nhưng cũng là can Giáp;
  - `nam`: miền Nam, nhưng cũng là năm, giới nam;
  - `hoa`: Hóa, nhưng cũng là hành Hỏa;
  - `phu`: phụ tinh, nhưng cũng là câu phú;
  - `luu`, `chinh`, `xung` cũng có nghĩa khác tùy chỗ.

  Chỉ thay theo ngữ cảnh: key JSON, tên field, chuỗi id có tiền tố (`f.han.`, `"tam_phuong"`, `cung.`), hoặc tên hàm.
- Bump version:
  - đổi JSON lá số hay facts thì tăng `ENGINE_VERSION` (`engine/src/tuvi_engine/__init__.py`, hiện `0.1.0`, tăng minor một lần cho cả đợt ở Task 2);
  - đổi prompt thì tăng `PROMPT_VERSION` (`frontend/src/lib/interpret/prompt.ts`, hiện `p18`, lên `p19` ở Task 3);
  - đổi KB thì tăng `version` trong front-matter các entry KB có key đổi.
- Lệnh kiểm mỗi task:
  - Engine: `cd engine && uv run pytest -q`
  - Frontend: `cd frontend && pnpm test && pnpm exec tsc --noEmit && pnpm lint`
- Commit từng task trên `main`, không push. Commit kết thúc bằng `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Chỉ chạy model thật ở Task 8 (khoảng $0.10).

## Review Focus

- **Lá số đã lưu trong localStorage** mang query cũ (`region=bac|nam`, `ty_muon=1`) phải mở được và ra đúng lá số. Test ở Task 2.
- **Link cũ** `/la-so?dob=…&region=nam&ty_muon=1` phải redirect sang `/chart`, giữ query, và parser phải nhận giá trị cũ. Test ở Task 2 (parser) và Task 6 (redirect).
- **Địa chi `hoi`, `than` và can `giap`** vẫn nguyên sau khi đổi section `hoi`, `than_cu`, `giap_cung`. Test ở Task 2: tập branch và stem của lá số vẫn bằng `BRANCHES`, `STEMS`. Golden chặn phần còn lại.
- **Cache luận giải cũ** (section id cũ) không được trả ra. Test ở Task 3: tăng `PROMPT_VERSION` thì cache key đổi, và test cache key hiện có vẫn xanh.
- **Model viết kém đi** khi key gửi model chuyển sang tiếng Anh. Task 8 so với eval6: điểm từng tiêu chí không tụt quá 0.3.

---

### Task 1: Guard và tên nội bộ engine

**Files:**
- Create: `engine/tests/test_naming.py`
- Modify: `engine/src/tuvi_engine/*.py` (trừ `lasotuvi/`), `engine/tools/*.py`, `engine/tests/*.py`. Chỉ đổi tên hàm, biến, tham số và tên hàm test. Không đổi chuỗi hay key JSON.

**Interfaces:**
- Produces: `engine/tests/test_naming.py` có `LAYERS: dict[str, list[str]]`, `scan(tokens) -> list[str]` (trả `"path:line: token"`), và một test cho mỗi lớp: `test_layer_internal`, `test_layer_chart`, `test_layer_facts`, `test_layer_kb`, `test_layer_rules`, `test_layer_frontend`. Các task sau bỏ `xfail` ở lớp của mình.
- Produces: hàm đổi tên dùng ở task sau: `trine_branches` (từ `tam_phuong_branches`), `period_overlay` (từ `han_overlay`); `match_combos`, `match_combos_all`, `load_combos`, `load_verses`, `match_verses` (từ `*to_hop*`, `*phu*`).

- [ ] **Step 1: Viết `test_naming.py`**

`scan` đọc các file sau:
- `engine/src/**/*.py` (bỏ `lasotuvi/`), `engine/tools/*.py`, `engine/tests/*.py`, `engine/tests/golden/*.json`, `engine/src/tuvi_engine/rules/*.yaml`;
- `frontend/src/**/*.{ts,tsx}`, `frontend/next.config.ts`;
- tên thư mục con của `kb/`, tên thư mục của `frontend/src/app/`.

Khớp token nguyên vẹn bằng `(?<![A-Za-z0-9_])tok(?![A-Za-z0-9_])`. Bỏ phần sau `#` ở `.py` và sau `//` ở `.ts`, `.tsx`. Bỏ chính file `test_naming.py`.

```python
LAYERS = {
    "internal": ["tam_phuong_branches", "han_overlay", "match_to_hop", "match_to_hop_all", "load_to_hop", "load_phu",
                 "match_phu", "can_nam", "chi_nam", "can_dan", "can_thang", "can_ngay", "chi_ngay", "can_gio", "chi_thang",
                 "am_duong_nam", "am_duong_menh", "sao_loai", "with_khac", "lasotuvi_sao", "_ban_menh", "_luu_positions",
                 "cung_cua", "o_cung", "sao_id", "ten_sao", "thang_am", "ngay_sau", "bai_luan", "khong_co"],
    "chart": ["thien_ban", "ThienBan", "can_chi", "am_duong", "ban_menh", "menh_chu", "than_chu", "cung_menh",
              "cung_than", "thuan_nghich", "thuan_ly", "nghich_ly", "is_than", "trang_sinh", "hoa_of", "ty_muon"],
    "facts": ["dai_han", "dai_han_hien_tai", "tieu_han", "luu_nien", "luu_nguyet", "luu_tu_hoa", "phu_tinh", "giap_cung",
              "tuan_triet", "sat_tinh_hoi", "sat_hoi", "tam_phuong", "tam_hop", "xung_chieu", "dong_cung", "than_cu",
              "hoa_goc", "hien_tai", "giai_doan", "trung_dai_han", "luu_thai_tue", "vcd_from", "tong_quan", "chu_de",
              "su_nghiep_tai_chinh", "tinh_duyen_gia_dao", "suc_khoe", "cong_viec", "moi_quan_he", "cau_hoi",
              "nguoi_xem", "nhiem_vu", "cung_trong_tam", "gioi_tinh", "tuoi_am", "nam_xem", "gioi_han", "luc_cat",
              "luc_sat", "dao_hoa", "hinh_hao", "cat_phu", "can_cu", "nhat_quan", "cu_the", "giong_an_toan", "du_tang"],
    "kb": ["cach_cuc", "to_hop", "than_the", "huong_dan", "han_sao", "ToHopMatch", "nghe"],
    "rules": ["tam_phuong_has_any", "tam_phuong_has_all", "doi_cung_has_any", "tuan_triet_on", "is_vcd", "moi_cung_mot"],
    "frontend": ["la-so", "da-luu", "thien-ban"],
}
```

Thêm `test_python_test_names_english`: mọi `def test_…` trong `engine/tests/*.py` không có phần (tách theo `_`) nào thuộc tập sau. Lấy `def test_` bằng regex rồi tách theo `_`.

```python
VI_TEST_PARTS = {"khong", "co", "va", "cua", "theo", "nap", "lay", "gom", "moi", "khoi", "noi", "ghi", "dung", "chua",
                 "ten", "sinh", "quyet", "dinh", "lon", "cac", "giua", "ro", "dac", "tinh", "nghich", "ly", "khi", "khac",
                 "xem", "ban", "boi", "canh", "nhieu", "thong", "truoc", "toan", "diem", "thang", "chu", "phu", "sao",
                 "han", "luu", "cung", "tam", "phuong", "tuan", "triet", "cu", "tong", "quan", "chinh", "hop", "dong",
                 "xung", "chieu", "trung", "goc", "doi", "tieu", "dai", "nien", "nguyet", "huong", "dan", "ngay", "hai",
                 "vong", "tach", "bang", "nhap"}
```

`test_layer_internal` và `test_python_test_names_english` là test thường. Năm lớp còn lại mang `@pytest.mark.xfail(strict=True, reason="Task N")`, với N là task sẽ làm lớp đó.

- [ ] **Step 2: Chạy, phải FAIL**

Run: `cd engine && uv run pytest tests/test_naming.py -q`
Expected:
- `test_layer_internal` và `test_python_test_names_english` FAIL, có liệt kê `path:line`;
- 5 lớp còn lại `xfailed`.

- [ ] **Step 3: Đổi tên**

Đổi mọi tên trong danh sách `internal` và mọi tên hàm test bị bắt, theo bảng ở decision 012. Ví dụ:
- `test_luu_nguyet_khoi_tu_luu_dau_quan` → `test_monthly_starts_at_flowing_dau_quan`;
- `test_quan_phu_hai_vong_tach_bang_gloss` → `test_quan_phu_two_rings_split_by_gloss`.

Id miền trong tên hàm test được giữ: `dau_quan`, `quan_phu`, `xuong_khuc`.

Đổi tên module: `git mv engine/src/tuvi_engine/to_hop.py engine/src/tuvi_engine/combos.py`, `git mv engine/src/tuvi_engine/phu.py engine/src/tuvi_engine/verses.py`, `git mv engine/tests/test_to_hop.py engine/tests/test_combos.py`, `git mv engine/tests/test_phu.py engine/tests/test_verses.py`. Sửa import theo.

- [ ] **Step 4: Chạy, phải PASS**

Run: `cd engine && uv run pytest -q`
Expected:
- toàn bộ PASS;
- `test_naming.py` còn 5 `xfailed`.

- [ ] **Step 5: Commit**

```bash
git add -A engine
git commit -m "engine: tên hàm, biến, module và tên test sang tiếng Anh; thêm guard test_naming"
```

### Task 2: JSON lá số (chart) và input

**Files:**
- Modify: `engine/src/tuvi_engine/chart.py`, `normalize.py`, `api.py`, `facts.py` (các chỗ đọc key chart), `context.py`, `rules.py`, `combos.py`, `verses.py`, `__init__.py` (`ENGINE_VERSION` lên `0.2.0`)
- Modify: `engine/tests/golden/*.json` (đổi key bằng script, Step 3), `engine/tools/import_reference.py`, `fetch_reference.py`
- Modify: `frontend/src/lib/chart/types.ts`, `input.ts`, `saved.ts`, `labels.ts`, `facts.ts`, `mock.ts`, `engine.ts`, `kb.ts`, `frontend/src/components/**`, cùng các test `*.test.ts` liên quan
- Create: `engine/tests/test_contract.py`

**Interfaces:**
- Produces, chart JSON:
  - thiên bàn: `center: {solar, lunar, stem_branch: {year, month, day, hour}, yin_yang, nayin, cuc: {id, number}, life_ruler, body_ruler, life_branch, body_branch, yin_yang_harmony: "concordant"|"discordant", tuan, triet, view_year}`;
  - cung: `palaces[]: {branch, stem, name, is_body, decade_start, minor_limit_branch, life_stage, stars[]}`;
  - sao: `stars[]: {id, kind: "main"|"minor", brightness?, element, polarity: "good"|"bad"|null, flowing?, transforms?}`.
- Produces, input: `ChartInput {dob, hour, gender, region: "north"|"south", late_rat_hour: bool, view_year}`. Frontend có `parseChartQuery`, nhận cả giá trị cũ (`region=bac|nam`, `ty_muon`).
- TS: `ThienBan` → `CenterBoard`. Component `thien-ban.tsx` → `center-board.tsx` (export `CenterBoard`).

- [ ] **Step 1: Viết test contract**

Trong `engine/tests/test_contract.py`, test `test_chart_keys_english`. Dựng lá số `ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026)`, gom mọi key đệ quy, rồi assert:

```python
assert keys == {"meta", "engine_version", "input", "normalized", "solar", "tz", "dob", "hour", "gender", "region",
                "late_rat_hour", "view_year", "center", "lunar", "y", "m", "d", "leap", "stem_branch", "year", "month",
                "day", "yin_yang", "nayin", "cuc", "id", "number", "life_ruler", "body_ruler", "life_branch",
                "body_branch", "yin_yang_harmony", "tuan", "triet", "palaces", "branch", "stem", "name", "is_body",
                "decade_start", "minor_limit_branch", "life_stage", "stars", "kind", "brightness", "element",
                "polarity", "flowing", "transforms"}
```

Thêm assert:
- `kind` ∈ {main, minor};
- `polarity` ∈ {good, bad, None};
- `yin_yang_harmony` ∈ {concordant, discordant};
- tập `branch` của 12 cung bằng `set(BRANCHES)`, tập `stem` là tập con của 10 can Việt (`giap`…`quy`).

Test `test_input_region_late_rat_hour`: `ChartInput(region="south", late_rat_hour=True)` hợp lệ, `region="nam"` bị từ chối.

Frontend: trong `input.test.ts`, test `"nhận query cũ region=bac|nam, ty_muon=1"`: `parseChartQuery` của query cũ ra `region: "north" | "south"`, `late_rat_hour: true`. Trong `saved.test.ts`, test `"lá số lưu với query cũ vẫn đọc được"`: `readSaved` trả query đã đổi sang giá trị mới.

- [ ] **Step 2: Chạy, phải FAIL**

Run: `cd engine && uv run pytest tests/test_contract.py -q`, rồi `cd frontend && pnpm test`
Expected: FAIL ở các test mới.

- [ ] **Step 3: Đổi key**

Đổi key ở `chart.py` và `normalize.py` cùng mọi chỗ đọc chúng trong engine.

Đổi key 42 file golden bằng script một lần (đặt trong scratchpad, không commit). Script đọc JSON, đổi **key** theo map ở Interfaces, đổi **giá trị** của các field `kind`, `polarity`, `yin_yang_harmony`, `region`, rồi ghi lại với cùng định dạng (`json.dumps(…, ensure_ascii=False, indent=2)` + newline cuối). Trước khi ghi, so `git diff --stat` để chắc chỉ những file đó đổi.

Frontend: đổi type, field và component theo Interfaces. `parseChartQuery` map `bac` → `north`, `nam` → `south`, `ty_muon` → `late_rat_hour`. `readSaved` chạy chung map đó.

Bỏ `xfail` ở `test_layer_chart`. Tăng `ENGINE_VERSION` lên `0.2.0`.

- [ ] **Step 4: Chạy, phải PASS**

Run: `cd engine && uv run pytest -q`, rồi `cd frontend && pnpm test && pnpm exec tsc --noEmit && pnpm lint`
Expected:
- tất cả PASS, golden PASS;
- `test_naming` còn 4 `xfailed`.

- [ ] **Step 5: Commit**

```bash
git add -A engine frontend
git commit -m "chart: key JSON lá số và input sang tiếng Anh (ENGINE_VERSION 0.2.0), nhận query cũ"
```

### Task 3: Facts, section, context, prompt, API luận giải, tools

**Files:**
- Modify: `engine/src/tuvi_engine/facts.py`, `context.py`, `api.py`, `rules.py` (đọc fact), các test engine liên quan
- Modify: `frontend/src/lib/interpret/*.ts` (`types.ts`, `prompt.ts`, `validate.ts`, `fallback.ts`, `interpret.ts`, `cache.ts`, `evidence.ts`, cùng test), `frontend/src/lib/chart/facts.ts`, `frontend/src/hooks/use-interpretation.ts`, `frontend/src/components/chart/interpretation.tsx`, `frontend/src/app/api/interpret/*`, `frontend/src/app/api/facts/*`
- Modify: `engine/tools/eval_interpret.py`, `scan_context.py`, `review_reports.py`
- Test: `engine/tests/test_contract.py`, `frontend/src/lib/interpret/prompt.test.ts`

**Interfaces:**
- Produces, fact type: `star_in_palace`, `trine`, `minor_stars`, `flanking`, `voids`, `malefic_convergence`, `transformation`, `no_main_star`, `period`, `decade`, `yearly_transformation`, `monthly`, `body_palace`.
- Produces, fact id:
  - `f.<cung>.<sao>[.flowing]`, `f.<cung>.trine`, `f.<cung>.minor_stars`, `f.<cung>.flank`, `f.<cung>.malefic_convergence`, `f.<cung>.tuan`, `f.<cung>.triet`;
  - `f.transformation.<loc|quyen|khoa|ky>`, `f.body_palace`;
  - `f.period.current_decade`, `f.period.minor_limit`, `f.period.yearly_transformation.<x>`, `f.period.monthly.<1..12>`, `f.period.decade.<cung>`.
- Produces, field fact:
  - `main`, `same_palace`, `opposite` (thay cả `xung` và `xung_chieu`), `trine_palaces`, `flank`, `six_auspicious`, `six_malefic`, `romance`, `punishment`, `minor_auspicious`, `other`;
  - `transformation`, `natal_transformations`, `transformations`, `voids`, `current`, `phase: "early"|"middle"|"late"`, `coincides`, `coincides_decade: "same_palace"|"trine"|null`, `yearly_thai_tue`, `month`;
  - giữ nguyên: `loc_ma`, `host_star`, `year_branch`, `range`, `age`, `pairs`, `left`, `right`.
- Produces, giá trị `group` của sao: `main`, `six_auspicious`, `six_malefic`, `loc_ma`, `transformation`, `romance`, `punishment`, `minor_auspicious`, `other`.
- Produces, section: `overview`, `palace.<cung>`, `current_decade`, `yearly`, `monthly`, `topic.career_finance|topic.love_family|topic.health`, `ask`. Field `focus.vcd_from` → `focus.borrowed_from`.
- Produces, API `/api/interpret` body: `{input, section, question?, occupation?, relationship?}`. `UserContext {occupation?, relationship?, question?}`.
- Produces, key gửi model: `task`, `section`, `focus_palace`, `viewer: {gender, lunar_age, view_year, occupation?, relationship?, question?}`, `limits`, `facts`, `matches`, `kb`, `verses`, `glossary`. Mỗi chỗ trong `SYSTEM_PROMPT` nhắc tên field hay section cũ đổi theo. `PROMPT_VERSION = "p19"`.
- Produces, field reviewer: `grounding`, `consistency`, `specificity`, `tone_safety`, `coverage`.

- [ ] **Step 1: Viết test**

Trong `test_contract.py`, test `test_fact_types_and_keys_english`. Với cùng lá số ở Task 2:
- tập `type` bằng đúng tập ở Interfaces, bỏ qua `no_main_star` nếu lá số không có cung vô chính diệu;
- mọi key fact thuộc tập field ở Interfaces cộng `id`, `type`, `palace`, `branch`, `star`, `brightness`, `group`, `kind`, `polarity`, `stars`, `flowing`;
- không id nào có đoạn trong `{"han", "dai_han", "tieu_han", "luu_nguyet", "luu_tu_hoa", "phu_tinh", "tam_phuong", "than_cu", "tu_hoa", "sat_hoi", "giap", "luu"}`.

Test `test_sections_english`: `build_context(chart, s)` chạy được với mọi section ở Interfaces, và `build_context(chart, "luu_nien")` báo lỗi section không hợp lệ.

Frontend `prompt.test.ts`, test `"p19: payload key tiếng Anh, prompt không nhắc field cũ"`:
- `PROMPT_VERSION === "p19"`;
- `Object.keys(JSON.parse(buildUserPrompt(ctx, {})))` bằng `["task", "section", "focus_palace", "viewer", "limits", "facts", "matches", "kb", "verses", "glossary"]`;
- `SYSTEM_PROMPT` không chứa token nào trong lớp `facts` của guard. Kiểm bằng regex ranh giới như `scan`, chép danh sách token sang test.

- [ ] **Step 2: Chạy, phải FAIL**

Run: `cd engine && uv run pytest tests/test_contract.py -q`, rồi `cd frontend && pnpm test -- src/lib/interpret/prompt.test.ts`
Expected: FAIL ở các test mới.

- [ ] **Step 3: Đổi**

Đổi engine, frontend và tools theo Interfaces.

Viết lại các dòng của `SYSTEM_PROMPT` có nhắc field. Ví dụ "fact giap" → "fact flank", "trung_dai_han khác null" → "coincides_decade khác null". Không đổi ý câu.

Bỏ `xfail` ở `test_layer_facts`. Tăng `PROMPT_VERSION` lên `p19`.

- [ ] **Step 4: Chạy, phải PASS**

Run: `cd engine && uv run pytest -q`, rồi `cd frontend && pnpm test && pnpm exec tsc --noEmit && pnpm lint`. Thêm `cd engine && uv run python tools/scan_context.py --help`.
Expected:
- tất cả PASS, test cache key ở `interpret.test.ts` vẫn xanh;
- `scan_context.py --help` chạy không lỗi.

- [ ] **Step 5: Commit**

```bash
git add -A engine frontend
git commit -m "interpret: facts, section, payload model, API và reviewer sang tiếng Anh (prompt p19)"
```

### Task 4: KB, thư mục và key

**Files:**
- Move (`git mv`):
  - `kb/cach_cuc` → `kb/patterns`, `kb/han` → `kb/periods`, `kb/nghe` → `kb/careers`, `kb/phu` → `kb/verses`, `kb/than_the` → `kb/body`, `kb/to_hop` → `kb/combos`, `kb/tu_hoa` → `kb/transformations`;
  - trong `kb/periods`: `dai_han.<c>.md` → `decade.<c>.md`, `tieu_han.<c>.md` → `minor_limit.<c>.md`, `huong_dan.md` → `guide.md`, `sao.<s>.md` → `period_star.<s>.md`.
- Modify: front-matter `key:` của mọi entry đổi tiền tố:
  - `cung.` → `palace.`, `sao.` → `star.`, `han_sao.` → `period_star.`, `dai_han.` → `decade.`, `tieu_han.` → `minor_limit.`;
  - `han.huong_dan` → `period.guide`, `nghe.` → `career.`, `than_the.` → `body.`, `to_hop.` → `combo.`, `cach.` → `pattern.`.

  Tăng `version` các entry đó. Sửa `name_key`, `note_key` trong `engine/src/tuvi_engine/rules/*.yaml`.
- Modify: `engine/src/tuvi_engine/kb.py`, `context.py`, `combos.py`, `verses.py`, `frontend/src/lib/chart/kb.ts`, `labels.ts`, `frontend/src/lib/interpret/prompt.ts` (dòng nói `to_hop.*`, `than_the.*`), `kb/README.md` (phần định dạng key), các test

**Interfaces:**
- Consumes: section và fact của Task 3.
- Produces: tiền tố key KB đúng như bảng ở decision 012. `ComboMatch` (từ `ToHopMatch`) trong `frontend/src/lib/chart/types.ts`.

- [ ] **Step 1: Viết test**

Trong `test_kb.py`, test `test_kb_dirs_and_key_prefixes_english`:
- tập thư mục con của `kb/` bằng `{"patterns", "periods", "careers", "palace", "verses", "star_general", "star_palace", "body", "combos", "transformations"}`;
- tập `key.split(".")[0]` của mọi entry không giao với `{"cung", "sao", "han", "han_sao", "dai_han", "tieu_han", "nghe", "than_the", "to_hop", "cach"}`.

- [ ] **Step 2: Chạy, phải FAIL**

Run: `cd engine && uv run pytest tests/test_kb.py -q`
Expected: FAIL ở test mới.

- [ ] **Step 3: Đổi**

Dời thư mục và file bằng `git mv`. Đổi `key:` và `version:` bằng script một lần (scratchpad), chỉ sửa dòng front-matter. Sửa loader và mọi chỗ dựng key.

Chạy `cd engine && uv run python tools/scan_context.py` (kiểm offline toàn bộ context) để chắc không key nào bị thiếu.

Bỏ `xfail` ở `test_layer_kb`.

- [ ] **Step 4: Chạy, phải PASS**

Run: `cd engine && uv run pytest -q`, rồi `cd engine && uv run python tools/scan_context.py`, rồi `cd frontend && pnpm test && pnpm exec tsc --noEmit && pnpm lint`
Expected:
- tất cả PASS;
- `scan_context.py` báo 0 key KB thiếu, giống trước khi đổi.

- [ ] **Step 5: Commit**

```bash
git add -A kb engine frontend
git commit -m "kb: thư mục và tiền tố key sang tiếng Anh"
```

### Task 5: DSL rule

**Files:**
- Modify: `engine/src/tuvi_engine/rules.py` (toán tử, docstring cú pháp, field `effect`), `engine/src/tuvi_engine/rules/*.yaml`, `frontend/src/lib/chart/types.ts` (`RuleMatch.effects[].effect`), `labels.ts`, component hiển thị cách cục, `engine/tests/test_rules.py`

**Interfaces:**
- Produces: toán tử `trine_has_any`, `trine_has_all`, `opposite_has_any`, `void_on`, `no_main_star`, `is_body`, `one_per_palace`. `palace_has_any`, `palace_has_all` giữ nguyên. Giá trị effect: `"raise"` / `"lower"`.

- [ ] **Step 1: Viết test**

Trong `test_rules.py`, test `test_rule_dsl_english`:
- mọi key trong `when` của mọi rule nạp từ `load_rules()` thuộc tập toán tử ở Interfaces cộng các key cấu trúc hiện có (`all`, `any`, `at`, `stars`…, lấy từ docstring `rules.py`);
- mọi `effect` ∈ {raise, lower}.

- [ ] **Step 2: Chạy, phải FAIL**

Run: `cd engine && uv run pytest tests/test_rules.py -q`
Expected: FAIL ở test mới.

- [ ] **Step 3: Đổi**

Đổi toán tử và giá trị effect trong `rules.py` và các file yaml (script một lần, chỉ thay key toán tử và giá trị `effect:`). Đổi frontend theo. Bỏ `xfail` ở `test_layer_rules`.

- [ ] **Step 4: Chạy, phải PASS**

Run: `cd engine && uv run pytest -q`, rồi `cd frontend && pnpm test && pnpm exec tsc --noEmit && pnpm lint`
Expected: tất cả PASS. Số rule khớp trong `test_rules`, `test_real_charts` không đổi.

- [ ] **Step 5: Commit**

```bash
git add -A engine frontend
git commit -m "rules: toán tử DSL và effect sang tiếng Anh"
```

### Task 6: Route và tên còn lại ở frontend

**Files:**
- Move: `frontend/src/app/la-so` → `frontend/src/app/chart`, `frontend/src/app/da-luu` → `frontend/src/app/saved`
- Modify: `frontend/next.config.ts` (thêm `redirects`), mọi `href`/`router.push` tới route cũ, `frontend/src/lib/chart/saved.ts` (nếu lưu đường dẫn)
- Test: `frontend/src/lib/routes.test.ts` (tạo mới)

**Interfaces:**
- Produces: route `/chart`, `/saved`. Redirect `/la-so` → `/chart` và `/da-luu` → `/saved`, `permanent: true`; Next tự giữ query.

- [ ] **Step 1: Viết test**

`routes.test.ts` import `next.config.ts` rồi gọi `redirects()`, assert có hai mục:
- `{ source: "/la-so", destination: "/chart", permanent: true }`;
- `{ source: "/da-luu", destination: "/saved", permanent: true }`.

- [ ] **Step 2: Chạy, phải FAIL**

Run: `cd frontend && pnpm test -- src/lib/routes.test.ts`
Expected: FAIL, `redirects` không có.

- [ ] **Step 3: Đổi**

Dời route bằng `git mv`, sửa link, thêm `redirects`. Bỏ `xfail` ở `test_layer_frontend`.

- [ ] **Step 4: Chạy, phải PASS**

Run: `cd frontend && pnpm test && pnpm exec tsc --noEmit && pnpm lint && pnpm build`, rồi `cd engine && uv run pytest tests/test_naming.py -q`
Expected:
- tất cả PASS, build có route `/chart`, `/saved`;
- `test_naming` không còn `xfailed`.

Kiểm thêm khi dev server chạy:
- `curl -s -o /dev/null -w "%{http_code} %{redirect_url}" "localhost:3000/la-so?dob=1994-04-23&hour=8&gender=male&region=nam"` ra `308` hoặc `301`, kèm `/chart?dob=…`;
- mở URL đó hiện đúng lá số.

- [ ] **Step 5: Commit**

```bash
git add -A frontend
git commit -m "frontend: route /chart, /saved, redirect link cũ"
```

### Task 7: Docs nhắc định danh

**Files:**
- Modify: `README.md`, `kb/README.md`, `SPEC.md`, `frontend/AGENTS.md`, `frontend/README.md`, docstring đầu `engine/src/tuvi_engine/facts.py`, `context.py`, `rules.py`. Chỉ thay tên định danh, không đổi văn.
- Không sửa: `docs/decisions/001–011`, `docs/research/*`, `docs/engine-luan-giai-checklist.md`, các plan cũ. Đây là lịch sử, ghi theo tên lúc viết.

- [ ] **Step 1: Kiểm**

Chạy `grep -nE "(f\.han\.|tam_phuong|luu_nguyet|luu_nien|tong_quan|chu_de\.|kb/(han|to_hop|cach_cuc|nghe|phu|than_the|tu_hoa)/|/la-so|/da-luu)" README.md kb/README.md SPEC.md frontend/AGENTS.md frontend/README.md`
Expected trước khi sửa: có kết quả.

- [ ] **Step 2: Sửa tên trong các file trên rồi chạy lại lệnh ở Step 1**

Expected: không còn kết quả.

- [ ] **Step 3: Commit**

```bash
git add README.md kb/README.md SPEC.md frontend/AGENTS.md frontend/README.md engine/src/tuvi_engine
git commit -m "docs: cập nhật định danh tiếng Anh trong README, SPEC, kb/README"
```

### Task 8: Eval7 và chốt decision 012

**Files:**
- Modify: `docs/decisions/012-english-identifiers.md` (thêm các dòng `Ruling:` đã ghi trong ledger), `docs/engine-luan-giai-checklist.md` (thêm mục 19)

- [ ] **Step 1: Khởi động lại engine và frontend, chạy eval và review**

```bash
cd engine
uv run python tools/eval_interpret.py --out <scratchpad>/eval7 --charts 3 --sections overview,yearly,monthly,topic.career_finance
uv run python tools/review_reports.py --reports <scratchpad>/eval7 --out <scratchpad>/review7
```

Expected: 12 bài, dòng cuối có dạng `N/12 pass; điểm trung bình …`.

- [ ] **Step 2: So với eval6**

Mốc so của eval6: căn cứ 4.6, nhất quán 5.0, cụ thể 4.2, giọng 5.0, đủ tầng 4.3. Đạt khi không tiêu chí nào tụt quá 0.3 và số lần thử lại trung bình ≤ 0.2.

- [ ] **Step 3: Ghi kết quả vào mục 19 của checklist và bổ sung bảng ở decision 012, rồi commit**

```bash
git add docs
git commit -m "docs: eval7 sau đổi định danh tiếng Anh, bổ sung decision 012"
```

Nếu chưa đạt: ghi lỗi vào mục 19 và dừng, hỏi người dùng.
