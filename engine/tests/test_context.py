from datetime import date

import pytest

from tuvi_engine.chart import build_chart
from tuvi_engine.context import PALACES, build_context, chart_hash
from tuvi_engine.kb import load_kb
from tuvi_engine.normalize import ChartInput


@pytest.fixture(scope="module")
def chart():
    return build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))


def test_overview_takes_menh_and_trine(chart):
    ctx = build_context(chart, "overview")
    assert ctx["focus"]["palace"] == "menh"
    palaces = {f["palace"] for f in ctx["facts"] if f["type"] == "star_in_palace"}
    assert "menh" in palaces and palaces <= {"menh", "quan_loc", "tai_bach", "thien_di",
                                              next(p["name"] for p in chart["palaces"] if p["is_body"])}
    assert not any(f.get("flowing") for f in ctx["facts"])
    assert {m["palace"] for m in ctx["matches"]} <= {"menh"}
    assert ctx["kb"] and len({e["key"] for e in ctx["kb"]}) == len(ctx["kb"])
    assert ctx["kb"][-1]["key"].startswith(("palace.", "star.")) or len(ctx["kb"]) > 1


def test_kb_main_stars_first(chart):
    ctx = build_context(chart, "overview")
    first = ctx["kb"][0]["key"]
    assert first.count(".") == 2 and first.split(".")[1] == "menh"


def test_palace_and_period(chart):
    assert build_context(chart, "palace.tai_bach")["focus"]["palace"] == "tai_bach"
    dai = build_context(chart, "current_decade")
    assert any(f["id"] == "f.period.current_decade" for f in dai["facts"])
    assert any(e["key"] == "period.guide" for e in dai["kb"])
    flowing_mark = build_context(chart, "yearly")
    assert any(f["id"] == "f.period.minor_limit" for f in flowing_mark["facts"])
    assert any(f.get("flowing") for f in flowing_mark["facts"])


def test_section_sai(chart):
    with pytest.raises(ValueError, match="INVALID_SECTION"):
        build_context(chart, "palace.missing")


def test_hash_stable_and_differs_by_view_year(chart):
    other = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2027))
    assert chart_hash(chart) == chart_hash(build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026)))
    assert chart_hash(chart) != chart_hash(other)


def test_lexicon_covers_glossary_and_glossary_only_relevant_terms(chart):
    ctx = build_context(chart, "overview")
    assert len(ctx["lexicon"]) > len(ctx["glossary"]) > 0
    assert all("gloss" in g for g in ctx["glossary"])


def test_api_context():
    from fastapi.testclient import TestClient

    from tuvi_engine.api import app
    c = TestClient(app)
    ok = c.post("/v1/context", json={"dob": "1994-04-23", "hour": 8, "gender": "male", "section": "overview"})
    assert ok.status_code == 200 and ok.json()["section"] == "overview"
    bad = c.post("/v1/context", json={"dob": "1994-04-23", "hour": 8, "gender": "male", "section": "xyz"})
    assert bad.status_code == 422 and bad.json()["error"]["code"] == "INVALID_SECTION"


@pytest.mark.parametrize("section", ["overview", "current_decade", "yearly", "palace.tai_bach"])
def test_chart_has_malefic_convergence(section):
    # sat_tinh_hoi.stars là danh sách {star, palace, branch}, không phải id
    c = build_chart(ChartInput(dob=date(2002, 4, 24), hour=3, gender="male", view_year=2026))
    ctx = build_context(c, section)
    sat = [f for f in ctx["facts"] if f["type"] == "malefic_convergence" and f["stars"]]
    assert sat or section != "yearly"
    ids = {g["id"] for g in ctx["glossary"]}
    for f in sat:
        assert {s["star"] for s in f["stars"]} <= ids


def test_kb_minor_stars_same_palace_first(chart):
    ctx = build_context(chart, "overview")
    keys = [e["key"] for e in ctx["kb"]]
    phu = [k for k in keys if k.startswith("star.") and k != "star.that_sat"]
    # Mệnh Thân có Hữu Bật, Thiên Mã đồng cung → có KB, xếp trước phụ tinh ở cung khác
    assert {"star.huu_bat", "star.thien_ma"} <= set(phu)
    assert phu.index("star.huu_bat") < 3


def test_kb_general_careers_and_body(chart):
    """Quan Lộc: nghề theo chính tinh tam hợp Mệnh–Tài–Quan. Tật Ách: vùng cơ thể theo sao ở cung."""
    by = {p["name"]: p for p in chart["palaces"]}
    chinh = {s["id"] for n in ("menh", "tai_bach", "quan_loc") for s in by[n]["stars"] if s["kind"] == "main" and not s.get("flowing")}
    keys = {e["key"] for e in build_context(chart, "palace.quan_loc")["kb"]}
    assert chinh and {f"career.{s}" for s in chinh} <= keys
    keys = {e["key"] for e in build_context(chart, "palace.tat_ach")["kb"]}
    assert any(k.startswith("body.") for k in keys)
    assert not any(k.startswith("career.") for k in keys)


def test_period_has_entering_stars(chart):
    """Đại hạn, lưu niên: thêm period_star.<sao> (bài nhập hạn ca) cho chính tinh ở cung hạn."""
    for section in ("current_decade", "yearly"):
        ctx = build_context(chart, section)
        focus = next(p for p in chart["palaces"] if p["branch"] == ctx["focus"]["branch"])
        chinh = [s["id"] for s in focus["stars"] if s["kind"] == "main" and not s.get("flowing")]
        keys = {e["key"] for e in ctx["kb"]}
        assert any(k.startswith("period_star.") for k in keys)
        assert all(f"period_star.{s}" in keys for s in chinh)


def test_kb_has_trine_main_stars(chart):
    """KB không cắt theo ngân sách: có ý nghĩa chính tinh của các cung tam phương, đúng cung của nó."""
    ctx = build_context(chart, "palace.tai_bach")
    by = {p["name"]: p for p in chart["palaces"]}
    keys = {e["key"] for e in ctx["kb"]}
    for name in ("menh", "quan_loc"):
        for s in by[name]["stars"]:
            if s["kind"] == "main" and not s.get("flowing") and s.get("brightness"):
                assert any(k.startswith(f"{s['id']}.{name}.") for k in keys)


def test_yearly_has_decade_context_and_yearly_transformation(chart):
    # Thứ tự luận hạn: lá số gốc → đại hạn → tiểu hạn. Lưu niên phải thấy đại hạn đang chạy và Lưu Tứ Hóa năm xem.
    flowing_mark = build_context(chart, "yearly")
    ids = {f["id"] for f in flowing_mark["facts"]}
    assert "f.period.current_decade" in ids and "f.period.minor_limit" in ids
    assert {f"f.period.yearly_transformation.{h}" for h in ("loc", "quyen", "khoa", "ky")} <= ids
    dai = next(f for f in flowing_mark["facts"] if f["id"] == "f.period.current_decade")
    # Chính tinh cung đại hạn (Phúc Đức) có mặt dù không nằm trong tam phương tiểu hạn (Quan Lộc)
    assert any(f["type"] == "star_in_palace" and f["palace"] == dai["palace"] and f["kind"] == "main" for f in flowing_mark["facts"])
    keys = [e["key"] for e in flowing_mark["kb"]]
    assert f"decade.{dai['palace']}" in keys
    # KB Hóa theo cung cho cả cung Lưu Tứ Hóa nhập
    for f in flowing_mark["facts"]:
        if f["type"] == "yearly_transformation":
            assert f"{f['transformation']}.{f['palace']}" in keys
    # Các section khác không mang fact hạn, Lưu Tứ Hóa
    for section in ("overview", "palace.menh"):
        types = {f["type"] for f in build_context(chart, section)["facts"]}
        assert not types & {"period", "yearly_transformation"}
    assert not any(f["type"] == "yearly_transformation" for f in build_context(chart, "current_decade")["facts"])


@pytest.mark.parametrize(
    "topic, focus, palaces",
    [
        ("career_finance", "quan_loc", {"quan_loc", "tai_bach", "menh", "thien_di", "no_boc"}),
        ("love_family", "phu_the", {"phu_the", "tu_tuc", "phuc_duc", "dien_trach", "menh"}),
        ("health", "tat_ach", {"tat_ach", "menh", "phuc_duc"}),
    ],
)
def test_topic_spans_palaces(chart, topic, focus, palaces):
    ctx = build_context(chart, f"topic.{topic}")
    assert ctx["focus"]["palace"] == focus
    stars = {f["palace"] for f in ctx["facts"] if f["type"] == "star_in_palace"}
    assert stars == palaces
    # Fact tổng hợp (tam phương, phụ tinh…) và cách cục, câu phú cho mọi cung của chuyên đề, không chỉ cung chính
    assert {f["palace"] for f in ctx["facts"] if f["type"] == "minor_stars"} == palaces
    assert {m["palace"] for m in ctx["matches"]} <= palaces
    keys = [e["key"] for e in ctx["kb"]]
    for p in palaces:
        assert f"palace.{p}" in keys
    # Hạn hiện tại đi kèm để gắn chủ đề với giai đoạn
    assert {"f.period.current_decade", "f.period.minor_limit"} <= {f["id"] for f in ctx["facts"]}
    assert not any(f["type"] == "yearly_transformation" for f in ctx["facts"])
    assert len({v["id"] for v in ctx["verses"]}) == len(ctx["verses"])


def test_topic_and_ask_have_minor_star_kb_each_palace(chart):
    # Phụ tinh đồng cung ở cung chuyên đề ngoài tam phương cung chính (Nô Bộc khi luận sự nghiệp) vẫn có KB sao.*
    ctx = build_context(chart, "topic.career_finance")
    keys = {e["key"] for e in ctx["kb"]}
    no_boc = [f["star"] for f in ctx["facts"] if f["type"] == "star_in_palace" and f["palace"] == "no_boc" and f["kind"] == "minor" and not f["flowing"]]
    assert no_boc and all(f"star.{s}" in keys for s in no_boc)
    # Hỏi đáp: như trên nhưng bỏ nhóm "other" ngoài cung Mệnh để context không phình
    from tuvi_engine.facts import STAR_GROUP

    hoi = {e["key"] for e in build_context(chart, "ask")["kb"]}
    assert all(f"star.{s}" in hoi for s in no_boc if s in STAR_GROUP)


def test_topic_general_kb(chart):
    keys = [e["key"] for e in build_context(chart, "topic.career_finance")["kb"]]
    assert any(k.startswith("career.") for k in keys)
    keys = [e["key"] for e in build_context(chart, "topic.health")["kb"]]
    assert any(k.startswith("body.") for k in keys)
    with pytest.raises(ValueError, match="INVALID_SECTION"):
        build_context(chart, "topic.other")


def test_period_section_has_flowing_star_kb(chart):
    for section in ("yearly", "monthly", "ask"):
        ctx = build_context(chart, section)
        keys = {e["key"] for e in ctx["kb"]}
        flowing_mark = {f["star"] for f in ctx["facts"] if f["type"] == "star_in_palace" and f["flowing"]}
        assert flowing_mark and all(f"star.{s}" in keys for s in flowing_mark)
    assert "star.thai_tue" not in {e["key"] for e in build_context(chart, "overview")["kb"]}


def test_monthly_section(chart):
    ctx = build_context(chart, "monthly")
    months = [f for f in ctx["facts"] if f["type"] == "monthly"]
    assert [m["month"] for m in months] == list(range(1, 13)) and ctx["focus"]["branch"] == months[0]["branch"]
    # Sao mọi cung (kể cả sao lưu), hạn hiện tại, Lưu Tứ Hóa; không có fact tổng hợp từng cung, không có câu phú
    assert {f["palace"] for f in ctx["facts"] if f["type"] == "star_in_palace"} == set(PALACES)
    assert any(f.get("flowing") for f in ctx["facts"])
    types = {f["type"] for f in ctx["facts"]}
    assert {"period", "yearly_transformation", "voids", "transformation"} <= types and not types & {"trine", "minor_stars", "flanking"}
    assert ctx["verses"] == [] and ctx["matches"] == []
    keys = [e["key"] for e in ctx["kb"]]
    assert "period.guide" in keys and all(f"palace.{p}" in keys for p in PALACES)
    assert any(k.startswith("period_star.") for k in keys)


def test_ask_whole_chart(chart):
    # Hỏi đáp: không biết trước câu hỏi chạm cung nào nên lấy cả lá số: sao mọi cung (kể cả sao lưu), fact tổng hợp
    # và cách cục mọi cung, hạn hiện tại, Lưu Tứ Hóa, lưu nguyệt; KB chính tinh theo cung, cung.*, hạn; câu phú mọi cung
    ctx = build_context(chart, "ask")
    assert ctx["focus"]["palace"] == "menh"
    assert {f["palace"] for f in ctx["facts"] if f["type"] == "star_in_palace"} == set(PALACES)
    assert {f["palace"] for f in ctx["facts"] if f["type"] == "minor_stars"} == set(PALACES)
    types = {f["type"] for f in ctx["facts"]}
    assert {"period", "yearly_transformation", "monthly", "transformation"} <= types and any(f.get("flowing") for f in ctx["facts"])
    keys = [e["key"] for e in ctx["kb"]]
    assert all(f"palace.{p}" in keys for p in PALACES) and "period.guide" in keys
    assert any(k.startswith("decade.") for k in keys) and any(k.startswith("minor_limit.") for k in keys)
    assert len(ctx["verses"]) >= len(build_context(chart, "overview")["verses"])


def test_overview_has_decade_map(chart):
    ctx = build_context(chart, "overview")
    chang = [f for f in ctx["facts"] if f["type"] == "decade"]
    assert len(chang) == 12 and chang == sorted(chang, key=lambda f: f["range"][0])
    assert not any(f["type"] == "decade" for f in build_context(chart, "palace.menh")["facts"])
    assert len([f for f in build_context(chart, "ask")["facts"] if f["type"] == "decade"]) == 12


def test_overview_has_destiny_base(chart):
    ctx = build_context(chart, "overview")
    assert [f["id"] for f in ctx["facts"] if f["type"] == "destiny_base"] == ["f.destiny_base"]
    keys = {"base.menh_cuc.menh_khac_cuc", "base.life_ruler.loc_ton", "base.body_ruler.van_xuong"}
    assert keys <= {e["key"] for e in ctx["kb"]} | set(ctx["kb_missing"])
    assert {"loc_ton", "van_xuong"} <= {g["id"] for g in ctx["glossary"]}
    # hỏi đáp có fact nhưng không nạp KB tầng nền; section khác không có
    assert any(f["type"] == "destiny_base" for f in build_context(chart, "ask")["facts"])
    assert not any(k.startswith("base.") for k in [e["key"] for e in build_context(chart, "ask")["kb"]])
    assert not any(f["type"] == "destiny_base" for f in build_context(chart, "palace.menh")["facts"])


def test_period_guide_names_monthly_key_months(chart):
    ctx = build_context(chart, "monthly")
    kb = next(e for e in ctx["kb"] if e["key"] == "period.guide")
    text = " ".join(str(v) for v in kb.values())
    assert "Lưu nguyệt" in text and "chủ điểm" in text


def test_period_star_falls_back_to_general_star_kb(chart):
    # Sao phụ chưa có period_star.*: lưu nguyệt nhận star.* của sao đó, kb_missing vẫn ghi key period_star thiếu
    ctx = build_context(chart, "monthly")
    keys = {e["key"] for e in ctx["kb"]}
    missing = [k for k in ctx["kb_missing"] if k.startswith("period_star.")]
    assert missing
    general = [f"star.{k.removeprefix('period_star.')}" for k in missing]
    entries, _ = load_kb()
    assert [k for k in general if k in entries and k not in keys] == []
