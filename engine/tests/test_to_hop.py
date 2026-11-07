"""Tổ hợp sao tại cung (kb/to_hop): test dương/âm khai báo trong front-matter, context."""

from datetime import date

import pytest

from tuvi_engine.chart import BRANCHES, PALACE_NAMES, build_chart
from tuvi_engine.context import build_context
from tuvi_engine.kb import load_kb, public
from tuvi_engine.normalize import ChartInput
from tuvi_engine.to_hop import combo_matches, load_to_hop

from test_rules import synth

COMBOS = load_to_hop()
CASES = [(c, i, t) for c in COMBOS for i, t in enumerate(c["tests"])]


@pytest.mark.parametrize(("combo", "i", "case"), CASES, ids=[f"{c['key']}-{i}" for c, i, _ in CASES])
def test_combo_case(combo, i, case):
    # Mệnh đặt sao cho cung `scope` rơi đúng địa chi `at`
    at = BRANCHES.index(case["at"])
    menh = BRANCHES[(at - PALACE_NAMES.index(combo["scope"])) % 12]
    chart = synth(menh, case.get("stars", {}), tuan=case.get("tuan", ()), triet=case.get("triet", ()))
    assert combo_matches(combo, chart, case["at"]) == case["expect"], case.get("note", "")


def test_key_theo_scope_va_an_dieu_kien():
    assert COMBOS
    for c in COMBOS:
        assert c["key"].endswith(f".{c['scope']}")
        assert not {"when", "tests"} & public(c).keys()


def test_context_nap_to_hop_khop_tai_cung(monkeypatch):
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    combo = next(c for c in COMBOS if c["scope"] == "phu_mau")
    monkeypatch.setattr("tuvi_engine.context.match_to_hop", lambda ch, palace: [combo["key"]] if palace == "phu_mau" else [])
    keys = [e["key"] for e in build_context(chart, "cung.phu_mau")["kb"]]
    assert combo["key"] in keys
    assert combo["key"] not in [e["key"] for e in build_context(chart, "cung.menh")["kb"]]
    assert load_kb()[0][combo["key"]]["body"]


def test_context_nap_to_hop_cua_cung_tam_phuong(monkeypatch):
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    menh, tai, phu_mau = (next(c for c in COMBOS if c["scope"] == s) for s in ("menh", "tai_bach", "phu_mau"))
    table = {"menh": menh["key"], "tai_bach": tai["key"], "phu_mau": phu_mau["key"]}
    monkeypatch.setattr("tuvi_engine.context.match_to_hop", lambda ch, palace: [table[palace]] if palace in table else [])
    keys = [e["key"] for e in build_context(chart, "cung.menh")["kb"]]
    assert menh["key"] in keys and tai["key"] in keys, "Tài Bạch nằm trong tam phương Mệnh"
    assert keys.index(menh["key"]) < keys.index(tai["key"]), "tổ hợp tại cung trọng tâm xếp trước"
    assert phu_mau["key"] not in keys, "Phụ Mẫu ngoài tam phương Mệnh"
