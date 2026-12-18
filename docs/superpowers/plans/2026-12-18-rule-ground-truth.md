# Ground truth và kiểm chứng rule base theo nguồn gốc — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mọi câu phú và mọi rule cách cục truy được về một dòng Hán văn có thật trong 紫微斗數全書, kiểm bằng test; sửa rule ở chỗ bản dịch lệch nguyên văn; thêm ground truth lịch âm Việt; lấy danh mục cách cục còn thiếu từ nguồn mở.

**Architecture:** Đưa Hán văn public domain (Wikisource, 全書 卷一–三) vào repo làm corpus tra cứu. Verse thêm trường `han`, rule thêm trường `sources` có cấu trúc; test bắt buộc mỗi trích dẫn Hán là chuỗi con của corpus. Việc đối chiếu nội dung (dòng Hán nào ứng với rule nào, rule có sai không) do agent `tuvi-expert` làm theo đợt, như các đợt review trước.

**Tech Stack:** Python 3 (engine, pytest, uv), YAML rule DSL, MediaWiki API của zh.wikisource.org, `gh` để đọc repo GitHub.

**Nguồn:** tài liệu "Tài liệu Tử Vi Đẩu Số" (https://claude.ai/artifact/SCnWJby6etLjQ2AGaYBgD2, 17/12/2026) và rà soát ngày 18/12/2026 dưới đây.

## Đối chiếu tài liệu với project (đã kiểm ngày 18/12/2026)

Tài liệu viết cho một app dựng trên iztro và repo Renhuai123. Project này không như vậy, nên chỉ lấy phần áp dụng được:

| Đề xuất trong tài liệu | Thực tế project | Trong plan |
|---|---|---|
| Dùng iztro, tự đổi lịch UTC+7 | Engine là lasotuvi (Python) đã đổi lịch bằng thuật toán Hồ Ngọc Đức, `timeZone=7`; chạy thử ra đúng Tết 1985, 2007, 2030, 2053 | Task 1: khóa bằng test |
| Tứ Hóa Canh, Nhâm theo lasotuvi gốc | Đã đối chiếu 5 nguồn (docs/decisions/006, P16): giữ Canh Khoa Thái Âm, Kỵ Thiên Đồng; Nhâm Khoa Tả Phù | Task 5 kiểm lại bằng Hán văn, chỉ báo cáo |
| Bảng đắc tính lasotuvi cần đối chiếu sách | Đã có `BRIGHTNESS_BOOK` theo Toàn Thư bản dịch (docs/decisions/008, 009), có dòng Thiên Phủ | Task 5 đối chiếu với Hán văn |
| `lib/classics` của Renhuai123 là toàn văn | Chỉ là trích đoạn (5–9 KB mỗi file) | Lấy toàn văn từ Wikisource (Task 2) |
| Wikisource không tải được | API chạy: 卷一 67.701, 卷二 106.736, 卷三 36.720 byte wikitext; chưa có 卷四 | Task 2 |
| `patterns.ts` hơn 1.100 dòng cách cục | Có thật, MIT; 5 file `lib/ziwei/patterns*.ts`, `patterns.ts` có 47 mục `name:` | Task 6: chỉ lấy danh mục làm gợi ý |
| Schema rule có `school`, `polarity`, `weight`, `breakers`, `sources` | Rule đã có `modifiers` raise/lower (thay `breakers`), test lá thật, `status`, `review`; nguồn chỉ ghi chữ trong `definition` | Task 4: chỉ thêm `sources` có cấu trúc |
| Mua sách Thái Thứ Lang, Thiên Lương | Repo chỉ có bản dịch Toàn Thư (docs/books, git-ignore) | Ngoài plan, cần người dùng quyết |

Không làm: `school`, `polarity`, `weight` (chưa có chỗ nào dùng; E6 trong docs/open-questions.md chưa chốt đa trường phái); dataset CC BY 4.0 của Renhuai123 (luận giải tiếng Trung theo phái Trung Quốc); tài liệu Ni Haixia (CC BY-NC-SA, cấm thương mại).

## Global Constraints

- Làm trên nhánh `dev`, commit từng task hoặc từng đợt, **không push, không merge**.
- Commit message tiếng Việt, kết thúc bằng `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- `docs/books` có bản quyền, git-ignore: không commit, không chép nguyên văn lời dịch; chỉ diễn ý và ghi trang.
- Hán văn 全書 là public domain: được commit nguyên văn, ghi nguồn Wikisource, revision id, ngày tải.
- Không gọi model thật (`engine/tools/eval_interpret.py`) trong plan này.
- KB không được có chữ Hán trong nội dung hiển thị; trường `han` của verse là trường riêng (`kb.PRIVATE`), không trả qua API.
- Sửa `kb/` làm đổi `kb_version`, cache luận giải cũ hết hiệu lực: chấp nhận, ghi trong commit.
- Mọi `quote_han`, `han` phải là chuỗi con của corpus sau khi chuẩn hóa (bỏ dấu câu, khoảng trắng, đổi giản thể sang phồn thể không làm: corpus Wikisource trộn cả hai, so nguyên ký tự).
- Rule đổi hành vi (điều kiện, modifier) phải giữ hoặc cập nhật test lá thật, chạy `uv run pytest` toàn bộ engine xanh trước khi commit.

## Review Focus

- Dòng Hán có dị bản (異體字, giản thể lẫn phồn thể, ví dụ 问/問) khiến trích dẫn đúng mà test báo không thấy: chuẩn hóa phải bỏ dấu câu và khoảng trắng; dị thể thì agent chép đúng ký tự trong corpus. Test ở Task 3 có ca `问` và `問` cùng lúc.
- Câu phú có trong bản dịch nhưng không có trong 卷一–三 (có thể ở 卷四 hoặc chỉ ở bản Việt): không được bịa dòng Hán; dùng `han_missing` kèm lý do. Test Task 3, Task 4 chấp nhận `han_missing` nhưng không chấp nhận chuỗi rỗng.
- Rule dựa trên thông lệ hoặc diễn giải, không có câu sách: `sources` phải có mục `work: thong_le` hoặc `dien_giai`, không ép gán dòng Hán. Test Task 4 ca rule chỉ có `thong_le`.
- Wikisource đổi nội dung sau này: corpus ghi revision id, tool tải lại theo đúng revision; test Task 2 kiểm file có revision id.
- Bản dịch Việt lệch nguyên văn ở chỗ rule đang dựa vào: không tự sửa rule ngay; agent báo `conflict`, rule chỉ đổi sau khi ghi quyết định vào checklist (Task 5, Task 7).

---

### Task 1: Ground truth lịch âm Việt Nam (UTC+7)

**Files:**
- Create: `engine/tests/test_lunar_vn.py`

**Interfaces:**
- Consumes: `lasotuvi.Lich_HND.S2L(dd, mm, yy, timeZone=7) -> [d, m, y, leap]`; `tuvi_engine.chart` (API lập lá số như `tests/test_golden.py` dùng) để kiểm can năm.

- [ ] **Step 1: Xác nhận giá trị bằng nguồn thứ hai.** Đối chiếu các ngày dưới với một lịch Việt in sẵn hoặc trang năm của Hồ Ngọc Đức (https://www.informatik.uni-leipzig.de/~duc/amlich/). Ghi URL đã dùng vào docstring của test. Nếu nguồn thứ hai lệch engine ở ngày nào thì dừng, báo người dùng.

- [ ] **Step 2: Viết test**

```python
CASES = [  # (dương lịch) -> (ngày, tháng, năm âm, nhuận)
    ((20, 1, 1985), (30, 12, 1984, 0)),
    ((21, 1, 1985), (1, 1, 1985, 0)),   # Tết Việt; Tết Trung Quốc là 20/02/1985
    ((20, 2, 1985), (1, 2, 1985, 0)),
    ((21, 3, 1985), (1, 2, 1985, 1)),   # tháng 2 nhuận
    ((19, 4, 1985), (30, 2, 1985, 1)),
    ((20, 4, 1985), (1, 3, 1985, 0)),
    ((16, 2, 2007), (29, 12, 2006, 0)),
    ((17, 2, 2007), (1, 1, 2007, 0)),   # Trung Quốc 18/02
    ((1, 2, 2030), (29, 12, 2029, 0)),
    ((2, 2, 2030), (1, 1, 2030, 0)),    # Trung Quốc 03/02
    ((17, 2, 2053), (29, 12, 2052, 0)),
    ((18, 2, 2053), (1, 1, 2053, 0)),   # Trung Quốc 19/02
]

@pytest.mark.parametrize(("solar", "lunar"), CASES)
def test_s2l_vietnam(solar, lunar):
    assert tuple(S2L(*solar, timeZone=7)) == lunar
```

Thêm `test_year_stem_at_tet_boundary`: lá số sinh 2007-02-17 có can chi năm Đinh Hợi, sinh 2007-02-16 là Bính Tuất; sinh 1985-02-10 là Ất Sửu tháng Giêng (lịch Trung Quốc ra Giáp Tý tháng Chạp).

- [ ] **Step 3: Chạy** `cd engine && uv run pytest tests/test_lunar_vn.py -v`. Expected: PASS ngay (engine đã đúng), đây là test khóa hành vi.

- [ ] **Step 4: Commit** `test(engine): khóa lịch âm Việt ở các năm lệch Tết với lịch Trung Quốc`

### Task 2: Corpus Hán văn 紫微斗數全書 卷一–三

**Files:**
- Create: `engine/tools/fetch_classics.py`
- Create: `docs/classics/quanshu/juan1.txt`, `juan2.txt`, `juan3.txt`, `docs/classics/README.md`
- Create: `engine/src/tuvi_engine/classics.py`
- Test: `engine/tests/test_classics.py`

**Interfaces:**
- Produces: `classics.corpus() -> str` (cả ba quyển, đã chuẩn hóa); `classics.normalize(s: str) -> str` (bỏ dấu câu Hán và Latin, khoảng trắng, xuống dòng); `classics.find(quote: str) -> list[tuple[str, str]]` trả `(quyển, tiêu đề mục)` nơi chuỗi xuất hiện, rỗng nếu không có. Đường dẫn corpus đổi được bằng env `TUVI_CLASSICS_DIR` (như `TUVI_KB_DIR`).

- [ ] **Step 1: Viết test**

```python
def test_corpus_has_three_volumes_with_revision():
    for n in (1, 2, 3):
        head = (CLASSICS / f"juan{n}.txt").read_text().splitlines()[0]
        assert head.startswith("# 紫微斗數全書/卷") and "revid=" in head

def test_known_sections_present():
    assert find("太微賦")  # tiêu đề mục 卷一
    assert find("問紫微所主若何")

def test_normalize_ignores_punctuation_and_space():
    assert normalize("紫微，天府。 ") == "紫微天府"

def test_no_wiki_markup_left():
    text = corpus()
    for junk in ("{{", "}}", "[[", "]]", "<ref", "&nbsp;"):
        assert junk not in text
```

- [ ] **Step 2: Chạy, xác nhận FAIL** (`ModuleNotFoundError: tuvi_engine.classics`).

- [ ] **Step 3: Viết `fetch_classics.py`.** Gọi `action=parse&prop=wikitext|revid&page=紫微斗數全書/卷N` (User-Agent chung, không chứa thông tin cá nhân), bỏ template, link, chú thích, giữ tiêu đề mục `==…==` thành dòng `## …`. Dòng đầu file: `# 紫微斗數全書/卷N revid=<id> fetched=<YYYY-MM-DD> source=zh.wikisource.org`. Tham số `--revid` để tải đúng revision cũ.

- [ ] **Step 4: Viết `classics.py`** theo Interfaces; `find` dựa vào vị trí trong văn bản đã chuẩn hóa và tiêu đề `##` gần nhất phía trước.

- [ ] **Step 5: Chạy tool, rồi test**: `uv run python tools/fetch_classics.py ../docs/classics/quanshu && uv run pytest tests/test_classics.py -v`. Expected: PASS.

- [ ] **Step 6: `docs/classics/README.md`**: nguồn, revision, ngày tải, ghi public domain (bản Minh, 羅洪先 biên soạn), cách tải lại, ghi rõ chưa có 卷四.

- [ ] **Step 7: Commit** `feat(engine): corpus Hán văn Tử Vi Đẩu Số Toàn Thư 卷一–三 từ Wikisource`

### Task 3: Câu phú có dòng Hán gốc (`han`) và test đối chiếu

**Files:**
- Modify: `kb/verses/menh.yaml`, `kb/verses/menh_ca_quyet.yaml`, `kb/verses/cung_khac.yaml` (70 câu)
- Modify: `engine/src/tuvi_engine/kb.py:69` (`PRIVATE` thêm `han`, `han_missing`)
- Modify: `engine/src/tuvi_engine/verses.py` (docstring: hai trường mới)
- Modify: `kb/README.md` (bảng verses: thêm trường)
- Test: `engine/tests/test_verses.py`

**Interfaces:**
- Consumes: `classics.find`, `classics.normalize` (Task 2).
- Produces: mỗi verse có đúng một trong hai: `han: <dòng Hán>` hoặc `han_missing: <lý do>`.

- [ ] **Step 1: Viết test**

```python
def test_every_verse_traces_to_han_text():
    for v in all_verses():
        assert ("han" in v) != ("han_missing" in v), v["id"]
        if "han" in v:
            assert find(v["han"]), f'{v["id"]}: không thấy trong corpus: {v["han"]}'
        else:
            assert v["han_missing"].strip(), v["id"]

def test_han_not_in_api():
    assert "han" not in public_entry(any_verse_with_han())
```

Thêm ca dị thể: một câu có `问`/`問` trong corpus dò bằng đúng ký tự corpus đang dùng.

- [ ] **Step 2: Chạy, xác nhận FAIL** (70 câu chưa có trường).

- [ ] **Step 3: Đợt đối chiếu bằng agent `tuvi-expert`**, mỗi file một đợt (3 đợt). Agent nhận: câu Hán Việt `text`, trang bản dịch trong `source`, công cụ `classics.find`. Với mỗi câu: tìm dòng Hán tương ứng, chép đúng ký tự corpus vào `han`; không thấy thì `han_missing` (vd "không có trong 卷一–三, có thể ở 卷四"). Báo cáo riêng các câu mà Hán Việt trong KB khác âm đọc của dòng Hán (lỗi phiên âm trong bản dịch), không tự sửa `text`.

- [ ] **Step 4: Chạy** `uv run pytest tests/test_verses.py tests/test_kb.py -v`. Expected: PASS.

- [ ] **Step 5: Ghi kết quả** vào `docs/rule-verify-checklist.md`, mục mới "Đợt 16 — câu phú đối chiếu Hán văn": số câu có `han`, số `han_missing`, danh sách câu lệch phiên âm chờ người quyết.

- [ ] **Step 6: Commit** mỗi đợt: `kb: câu phú <file> đối chiếu Hán văn 全書`

### Task 4: Trường `sources` có cấu trúc cho rule

**Files:**
- Modify: `engine/src/tuvi_engine/rules.py` (đọc, kiểm `sources`; docstring)
- Create: `engine/tools/migrate_rule_sources.py` (chạy một lần)
- Modify: 81 file `engine/src/tuvi_engine/rules/*.yaml`
- Create: `docs/decisions/013-nguon-rule.md`
- Test: `engine/tests/test_rules.py`

**Interfaces:**
- Consumes: `classics.find` (Task 2).
- Produces: schema mỗi mục trong `sources`:
  - `work`: một trong `quanshu_vi` (bản dịch, có `loc: "tr.N"`), `quanshu_han` (có `quote_han`, `loc` là tiêu đề mục do `find` trả), `thong_le` (thông lệ Việt hiện đại, có `ref` là URL hoặc tên sách), `dien_giai` (suy ra, có `note`).
  - Rule hợp lệ khi có ít nhất một mục; `quote_han` phải `find` thấy.

- [ ] **Step 1: Viết test**

```python
def test_every_rule_has_sources():
    for r in all_rules():
        assert r.get("sources"), r["id"]
        for s in r["sources"]:
            assert s["work"] in {"quanshu_vi", "quanshu_han", "thong_le", "dien_giai"}, r["id"]

def test_han_quotes_exist_in_corpus():
    for r in all_rules():
        for s in r["sources"]:
            if s["work"] == "quanshu_han":
                assert find(s["quote_han"]), f'{r["id"]}: {s["quote_han"]}'

def test_rule_with_only_convention_is_allowed():
    validate_sources([{"work": "thong_le", "ref": "https://…"}])  # không lỗi

def test_unknown_work_rejected():
    with pytest.raises(ValueError):
        validate_sources([{"work": "sach_khac"}])
```

- [ ] **Step 2: Chạy, xác nhận FAIL.**

- [ ] **Step 3: Thêm `validate_sources(sources: list[dict]) -> None` vào `rules.py`**, gọi khi nạp rule; ném `ValueError` khi thiếu trường bắt buộc theo `work`.

- [ ] **Step 4: `migrate_rule_sources.py`**: rút mọi `tr.N` trong `definition` thành mục `quanshu_vi` (giữ thứ tự, bỏ trùng); rule có chữ "thông lệ" hoặc "theo thông lệ" mà không có `tr.` thì thêm `thong_le` với `ref` để trống và in danh sách cần điền tay. Không sửa `definition`.

- [ ] **Step 5: Chạy migrate, điền tay các mục còn trống, chạy** `uv run pytest -q`. Expected: toàn bộ PASS (test `quote_han` chưa có mục nào nên qua).

- [ ] **Step 6: `docs/decisions/013-nguon-rule.md`**: vì sao chỉ thêm `sources` (không thêm `school`, `polarity`, `weight`), bốn loại `work`, quan hệ với `definition` (definition vẫn là lời giải thích cho người đọc).

- [ ] **Step 7: Commit** `rule: trường sources có cấu trúc cho 81 rule, kiểm trích dẫn Hán văn bằng test`

### Task 5: Đối chiếu bảng tĩnh với Hán văn (đắc tính, Tứ Hóa)

**Files:**
- Create: `docs/research/2026-12-18-bang-tinh-han-van.md`

**Interfaces:**
- Consumes: `classics.find`; `tuvi_engine/stars.py` (`BRIGHTNESS_BOOK`, bảng đắc tính gốc); bảng Tứ Hóa trong `lasotuvi/App.py` sau P16.

- [ ] **Step 1: Agent `tuvi-expert`** dò trong corpus các đoạn nêu miếu, vượng, hãm của 14 chính tinh và bảng 十干四化, lập bảng so với engine: ô khớp, ô lệch, ô sách không nói. Mỗi ô lệch ghi dòng Hán và vị trí `find` trả.

- [ ] **Step 2: Không sửa code.** Ô lệch đưa vào `docs/open-questions.md` thành câu hỏi mới (mã E7, E8…) theo mẫu sẵn có, kèm phương án đề xuất.

- [ ] **Step 3: Commit** `docs: đối chiếu đắc tính và Tứ Hóa với Hán văn 全書`

### Task 6: Danh mục cách cục còn thiếu (từ patterns.ts của Renhuai123)

**Files:**
- Create: `engine/tools/pattern_catalog.py`
- Create: `docs/research/2026-12-18-cach-cuc-con-thieu.md`

**Interfaces:**
- Consumes: `gh api repos/Renhuai123/ziwei-doushu/contents/lib/ziwei/<file>` cho `patterns.ts`, `patterns-dingfu.ts`, `patterns-dinggui.ts`, `patterns-dingpin.ts`, `patterns-dingza.ts`; `classics.find`; danh sách 81 rule.
- Produces: bảng gồm tên Hán, tên Hán Việt, đã có rule chưa (id), có trong corpus không (vị trí), ghi chú điều kiện theo lời mình.

- [ ] **Step 1: `pattern_catalog.py`**: tải 5 file, rút trường `name` (và `source` nếu có) bằng regex, in JSON. Không lưu code của repo kia vào project.

- [ ] **Step 2: Agent `tuvi-expert`** ghép tên Hán với 81 rule (qua `name_key`, KB `patterns/`), dò `find` cho từng tên, viết báo cáo. Ưu tiên: cách có trong 全書 và chưa có rule.

- [ ] **Step 3: Commit** `docs: danh mục cách cục chưa có rule, đối chiếu patterns.ts và Hán văn`

### Task 7: Đợt đối chiếu rule với Hán văn và sửa rule

**Files:**
- Modify: `engine/src/tuvi_engine/rules/*.yaml` (theo đợt), `kb/patterns/*.md` khi nội dung đổi theo
- Modify: `docs/rule-verify-checklist.md`

**Interfaces:**
- Consumes: `sources` (Task 4), `classics.find`, báo cáo Task 3.

- Create: `engine/tools/sweep_rules.py`

Làm theo nhóm của checklist hiện có (11 nhóm đầu + các rule đợt 14), mỗi đợt khoảng 10 rule:

- [ ] **Step 0 (một lần): `sweep_rules.py [--rule <id>...]`**: lập lá số như đợt 14–15 (script cũ nằm ngoài repo): ngày từ 1944-01-26 đến trước 2004-01-25, bước 11 ngày (như script quét đợt 15), 12 giờ mỗi ngày, giới tính xen kẽ `"male" if (hour + date.toordinal()) % 2 else "female"`, gọi `build_chart(ChartInput(...))` rồi `match_rules`, in tỉ lệ khớp từng rule và từng modifier. Kiểm: chạy cho `am_duong_phan_boi` ra khoảng 7,8% như `definition` ghi.

- [ ] **Step 1: Agent `tuvi-expert` cho một đợt**: với mỗi rule, tìm dòng Hán cho từng ý trong `definition` và modifier, thêm mục `quanshu_han`; verdict `khop` | `lech` | `khong_co_nguon`. `lech` là khi nguyên văn nói khác bản dịch theo cách làm đổi điều kiện hoặc modifier (vị trí, sao, raise/lower).
- [ ] **Step 2: Sửa** rule `lech` khi nguyên văn rõ ràng, cập nhật test lá thật và KB đi kèm; chỗ nguyên văn mơ hồ thì ghi "cần người quyết" trong checklist, không sửa.
- [ ] **Step 3: Chạy** `cd engine && uv run pytest -q` và `uv run python tools/sweep_rules.py --rule <các id trong đợt>`. Expected: toàn bộ PASS, tỉ lệ khớp mỗi rule ghi vào checklist.
- [ ] **Step 4: Commit mỗi đợt** `rule: đợt <n> đối chiếu Hán văn, sửa <k> rule`

Hết các đợt: mọi rule có ít nhất một `quanshu_han` hoặc ghi rõ vì sao chỉ có `thong_le`/`dien_giai`.

### Task 8: Rule mới cho cách cục còn thiếu

**Files:**
- Create: `engine/src/tuvi_engine/rules/<id>.yaml`, `kb/patterns/<id>*.md`, nhãn trong `frontend/src/lib/chart/labels.ts` (`CACH_LABEL`)

- [ ] **Step 1:** Chọn từ báo cáo Task 6 các cách có `quanshu_han`; mỗi rule mới theo đúng quy trình đợt 14 (test lá thật dương/âm/biên, KB, nhãn), `status: draft`.
- [ ] **Step 2:** Review độc lập bằng một agent `tuvi-expert` khác, sửa theo review rồi mới `agent_reviewed`.
- [ ] **Step 3:** `uv run pytest -q`, `cd frontend && pnpm vitest run`. Expected: PASS.
- [ ] **Step 4: Commit** `rule: thêm <n> cách cục có nguồn Hán văn`

Cuối plan: cập nhật `kb/README.md` (số entry), `.claude/agents/tuvi-expert.md` (dùng `classics.find` và `sources`), `SPEC.md` §6 (schema rule có `sources`).
