"""Contract tiếng Anh của output engine (docs/decisions/012)."""

from datetime import date

import pytest

from tuvi_engine.chart import BRANCHES, STEMS, build_chart
from tuvi_engine.normalize import ChartInput


@pytest.fixture(scope="module")
def chart():
    return build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))


def _keys(obj, out: set[str]) -> set[str]:
    if isinstance(obj, dict):
        for k, v in obj.items():
            out.add(k)
            _keys(v, out)
    elif isinstance(obj, list):
        for v in obj:
            _keys(v, out)
    return out


def _stars(chart):
    return [s for p in chart["palaces"] for s in p["stars"]]


def test_chart_keys_english(chart):
    assert _keys(chart, set()) == {
        "meta", "engine_version", "input", "normalized", "solar", "tz", "dob", "hour", "gender", "region",
        "late_rat_hour", "view_year", "center", "lunar", "y", "m", "d", "leap", "stem_branch", "year", "month",
        "day", "yin_yang", "nayin", "cuc", "id", "number", "life_ruler", "body_ruler", "life_branch",
        "body_branch", "yin_yang_harmony", "tuan", "triet", "palaces", "branch", "stem", "name", "is_body",
        "decade_start", "minor_limit_branch", "life_stage", "stars", "kind", "brightness", "element",
        "polarity", "flowing", "transforms"}
    stars = _stars(chart)
    assert {s["kind"] for s in stars} <= {"main", "minor"}
    assert {s["polarity"] for s in stars} <= {"good", "bad", None}
    assert chart["center"]["yin_yang_harmony"] in {"concordant", "discordant"}
    assert {p["branch"] for p in chart["palaces"]} == set(BRANCHES)
    assert {p["stem"] for p in chart["palaces"]} <= set(STEMS)


def test_input_region_late_rat_hour():
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=0, gender="male", region="south", late_rat_hour=True))
    assert chart["meta"]["input"]["region"] == "south"
    assert chart["meta"]["input"]["late_rat_hour"] is True
    with pytest.raises(ValueError):
        build_chart(ChartInput(dob=date(1994, 4, 23), hour=0, gender="male", region="nam"))


FACT_TYPES = {"star_in_palace", "trine", "minor_stars", "flanking", "voids", "malefic_convergence", "transformation",
              "no_main_star", "period", "decade", "yearly_transformation", "monthly", "body_palace", "destiny_base"}
FACT_KEYS = {
    "main", "same_palace", "opposite", "trine_palaces", "flank", "six_auspicious", "six_malefic", "romance",
    "punishment", "minor_auspicious", "other", "transformation", "natal_transformations", "transformations", "voids",
    "current", "phase", "coincides", "coincides_decade", "yearly_thai_tue", "month", "key_period", "loc_ma", "host_star",
    "year_branch", "range", "age", "pairs", "left", "right", "borrowed_from",
    "nayin", "nayin_element", "cuc", "cuc_element", "relation", "life_ruler", "body_ruler",
    "id", "type", "palace", "branch", "star", "brightness", "group", "kind", "polarity", "stars", "flowing",
}
OLD_ID_PARTS = {"han", "dai_han", "tieu_han", "luu_nguyet", "luu_tu_hoa", "phu_tinh", "tam_phuong", "than_cu", "tu_hoa",
                "sat_hoi", "giap", "luu"}
SECTIONS = ["overview", "palace.menh", "palace.tat_ach", "current_decade", "yearly", "monthly",
            "topic.career_finance", "topic.love_family", "topic.health", "ask"]


def test_fact_types_and_keys_english(chart):
    from tuvi_engine.facts import build_facts

    facts = build_facts(chart)["facts"]
    types = {f["type"] for f in facts}
    assert types == FACT_TYPES or types == FACT_TYPES - {"no_main_star"}
    keys = set()
    for f in facts:
        keys |= set(f)
        for v in f.values():
            if isinstance(v, dict):
                keys |= set(v)
    assert keys <= FACT_KEYS, keys - FACT_KEYS
    assert not [f["id"] for f in facts if OLD_ID_PARTS & set(f["id"].split("."))]
    assert {f["phase"] for f in facts if "phase" in f} <= {"early", "middle", "late"}
    assert {f["coincides_decade"] for f in facts if "coincides_decade" in f} <= {"same_palace", "trine", None}


def test_sections_english(chart):
    from tuvi_engine.context import build_context

    for s in SECTIONS:
        assert build_context(chart, s)["section"] == s
    with pytest.raises(ValueError):
        build_context(chart, "luu_nien")
