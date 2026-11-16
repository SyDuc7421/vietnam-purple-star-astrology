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
