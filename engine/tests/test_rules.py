"""Rule cách cục (SPEC §6.2, §10.2). Test dương/âm khai báo ngay trong file YAML."""

import json
from datetime import date
from pathlib import Path

import pytest

from tuvi_engine.chart import BRANCHES, PALACE_NAMES, build_chart
from tuvi_engine.facts import build_facts
from tuvi_engine.normalize import ChartInput
from tuvi_engine.rules import evaluate, load_rules, match_rule, match_rules, Context
from tuvi_engine.stars import CHINH_TINH

RULES, VERSION = load_rules()


def synth(menh: str, stars: dict, than: str | None = None, tuan=(), triet=()) -> dict:
    """Lá số tổng hợp: stars = {chi: ["sao", "sao:M", …]}."""
    palaces = []
    for b in BRANCHES:
        items = []
        for spec in stars.get(b, []):
            spec, _, host = spec.partition("@")  # "hoa_ky@thai_duong": Hóa của sao gốc
            sid, _, bri = spec.partition(":")
            items.append({"id": sid, "kind": "main" if sid in CHINH_TINH else "minor", "brightness": bri or None})
            if host:
                items[-1]["transforms"] = host
        palaces.append({"branch": b, "name": PALACE_NAMES[(BRANCHES.index(b) - BRANCHES.index(menh)) % 12], "stars": items})
    return {"palaces": palaces, "center": {"body_branch": than or menh, "tuan": list(tuan), "triet": list(triet)}}


CASES = [(r, i, t) for r in RULES for i, t in enumerate(r["tests"])]


@pytest.mark.parametrize(("rule", "i", "case"), CASES, ids=[f"{r['id']}-{i}" for r, i, _ in CASES])
def test_rule_case(rule, i, case):
    chart = synth(case["menh"], case.get("stars", {}), case.get("than"), case.get("tuan", ()), case.get("triet", ()))
    # rule xét cung khác Mệnh (vd Điền Trạch): `at` là địa chi của cung đó
    matches = [m for m in match_rule(rule, chart) if m["branch"] == case.get("at", case["menh"])]
    assert bool(matches) == case["expect"], case.get("note", "")
    if case["expect"] and "effects" in case:
        assert sorted(e["effect"] for e in matches[0]["effects"]) == sorted(case["effects"])


def test_thirty_patterns_unique_ids():
    ids = [r["id"] for r in RULES]
    assert len(ids) == len(set(ids)) >= 30
    assert all(r["name_key"] == f"cach.{r['id']}" for r in RULES)
    assert len(VERSION) == 12


def test_evidence_is_real_fact_id():
    # Mọi fact id rule trả ra phải tồn tại trong FactSheet của lá số đó
    for path in sorted((Path(__file__).parent / "golden").glob("*.json")):
        i = json.loads(path.read_text("utf-8"))["input"]
        chart = build_chart(ChartInput(dob=date.fromisoformat(i["dob"]), hour=i["hour"], gender=i["gender"],
                                       region=i["region"], late_rat_hour=i["late_rat_hour"], view_year=i["view_year"]))
        fact_ids = {f["id"] for f in build_facts(chart)["facts"]}
        for m in match_rules(chart)["matches"]:
            assert set(m["evidence_fact_ids"]) <= fact_ids, (path.stem, m)


def test_primitive_la_bao_loi():
    ctx = Context(synth("ty", {}), "ty")
    with pytest.raises(ValueError, match="không hỗ trợ"):
        evaluate({"missing": 1}, ctx)


def test_sat_pha_tham_tren_la_so_that():
    # Golden 1994: Mệnh Thân Thất Sát, tam phương có Phá Quân (Tý), Tham Lang (Thìn)
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    m = next(m for m in match_rules(chart)["matches"] if m["rule_id"] == "sat_pha_tham")
    assert m["palace"] == "menh"
    assert {"f.menh.that_sat", "f.quan_loc.pha_quan", "f.tai_bach.tham_lang", "f.menh.tam_phuong"} <= set(m["evidence_fact_ids"])


def test_transforms_distinguish_natal_star():
    chart = synth("ngo", {"ngo": ["vu_khuc:V", "thien_phu:M", "hoa_quyen@vu_khuc"], "dan": ["hoa_ky@thai_am"]})
    ctx = Context(chart, "ngo")
    assert evaluate({"transforms": {"hoa": "hoa_quyen", "star": "vu_khuc"}}, ctx)[0]
    assert not evaluate({"transforms": {"hoa": "hoa_quyen", "star": "thien_phu"}}, ctx)[0]
    assert not evaluate({"transforms": {"hoa": "hoa_ky", "star": "thai_am"}}, ctx)[0], "Hóa Kỵ không ở cung này"
    assert evaluate({"transforms": {"hoa": "hoa_ky", "star": "thai_am", "where": "tam_phuong"}}, ctx)[0]


def test_in_palace_checks_condition_at_other_palace():
    # Mệnh ở Ngọ thì Tật Ách ở Sửu (cách Mệnh 7 theo thứ tự PALACE_NAMES)
    tat_ach = BRANCHES[(BRANCHES.index("ngo") + PALACE_NAMES.index("tat_ach")) % 12]
    chart = synth("ngo", {"ngo": ["tu_vi:M"]})
    ctx = Context(chart, tat_ach)
    ok, ev = evaluate({"o_cung": {"cung": "menh", "when": {"palace_has": "tu_vi"}}}, ctx)
    assert ok and ev == {"f.menh.tu_vi"}
    assert not evaluate({"o_cung": {"cung": "menh", "when": {"palace_has": "pha_quan"}}}, ctx)[0]
    assert not evaluate({"palace_has": "tu_vi"}, ctx)[0], "điều kiện thường vẫn xét tại cung hiện tại"
