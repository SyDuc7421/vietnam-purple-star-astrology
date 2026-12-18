"""Câu phú cổ thư (kb/phu): test dương/âm khai báo trong YAML, quy tắc ngôn ngữ của gloss, context."""

import re
from datetime import date

import pytest

from tuvi_engine.chart import BRANCHES, PALACE_NAMES, build_chart
from tuvi_engine.context import build_context
from tuvi_engine.kb import load_glossary
from tuvi_engine.normalize import ChartInput
from tuvi_engine.verses import load_verses, verse_matches

from test_rules import synth

VERSES = load_verses()
CASES = [(v, i, t) for v in VERSES for i, t in enumerate(v["tests"])]


@pytest.mark.parametrize(("verse", "i", "case"), CASES, ids=[f"{v['id']}-{i}" for v, i, _ in CASES])
def test_verse_case(verse, i, case):
    # Mệnh đặt sao cho cung `scope` rơi đúng địa chi `at`
    at = BRANCHES.index(case["at"])
    menh = BRANCHES[(at - PALACE_NAMES.index(verse["scope"])) % 12]
    chart = synth(menh, case.get("stars", {}), tuan=case.get("tuan", ()), triet=case.get("triet", ()))
    assert verse_matches(verse, chart, case["at"]) == case["expect"]


def test_unique_ids_and_scope_is_palace():
    assert len(VERSES) >= 50
    assert all(v["scope"] in PALACE_NAMES for v in VERSES)
    assert all(v["source"].startswith("Tử Vi Đẩu Số Toàn Thư, tr.") for v in VERSES)


def test_gloss_no_literal_translation_no_chinese_chars():
    forbidden = {p.lower(): t["label"] for t in load_glossary() for p in t["forbidden_literal"]}
    han = re.compile(r"[㐀-鿿]")
    for v in VERSES:
        hits = [p for p in forbidden if p in v["gloss"].lower()]
        assert not hits, (v["id"], hits)
        assert not han.search(v["gloss"] + v["text"]), v["id"]


def test_context_verses_only_overview_and_palace():
    # Golden 1994: Mệnh Thân có Thất Sát → "Thất Sát Dần Thân Tí Ngọ…"
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    ids = [v["id"] for v in build_context(chart, "overview")["verses"]]
    assert "that_sat_tu_chinh" in ids
    assert set(build_context(chart, "overview")["verses"][0]) == {"id", "text", "source", "gloss"}
    assert build_context(chart, "current_decade")["verses"] == []
    assert build_context(chart, "yearly")["verses"] == []


# --- Đối chiếu Hán văn 全書 (docs/classics) ---
from tuvi_engine.classics import find  # noqa: E402
from tuvi_engine.kb import PRIVATE  # noqa: E402
from tuvi_engine.verses import match_verses  # noqa: E402


@pytest.mark.parametrize("verse", VERSES, ids=[v["id"] for v in VERSES])
def test_verse_traces_to_chinese_text(verse):
    assert ("zh" in verse) != ("zh_missing" in verse), "cần đúng một trong zh / zh_missing"
    if "zh" in verse:
        assert find(verse["zh"]), f"không thấy trong corpus: {verse['zh']}"
    else:
        assert verse["zh_missing"].strip()


def test_variant_characters_are_not_merged():
    # 卷一 phồn thể, 卷二 giản thể: trích dẫn phải chép đúng ký tự của corpus
    assert find("問紫微所主若何")
    assert find("问紫微所主若何") == []


def test_chinese_fields_private():
    assert {"zh", "zh_missing"} <= PRIVATE
    verse = next(v for v in VERSES if "zh" in v)
    case = next(t for t in verse["tests"] if t["expect"])
    at = BRANCHES.index(case["at"])
    menh = BRANCHES[(at - PALACE_NAMES.index(verse["scope"])) % 12]
    chart = synth(menh, case.get("stars", {}), tuan=case.get("tuan", ()), triet=case.get("triet", ()))
    shown = next(v for v in match_verses(chart, verse["scope"]) if v["id"] == verse["id"])
    assert "zh" not in shown and "zh_missing" not in shown
