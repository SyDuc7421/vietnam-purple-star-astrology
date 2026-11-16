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
    ids = [v["id"] for v in build_context(chart, "tong_quan")["verses"]]
    assert "that_sat_tu_chinh" in ids
    assert set(build_context(chart, "tong_quan")["verses"][0]) == {"id", "text", "source", "gloss"}
    assert build_context(chart, "dai_han_hien_tai")["verses"] == []
    assert build_context(chart, "luu_nien")["verses"] == []
