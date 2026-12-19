"""Rule cách cục (SPEC §6.2, §10.2). Test dương/âm khai báo ngay trong file YAML."""

import json
import subprocess
import sys
from datetime import date
from pathlib import Path

import pytest

from tuvi_engine.chart import BRANCHES, PALACE_NAMES, build_chart
from tuvi_engine.facts import build_facts
from tuvi_engine.normalize import ChartInput
from tuvi_engine.rules import evaluate, load_rules, match_rule, match_rules, Context
from tuvi_engine.stars import MAIN_STARS

RULES, VERSION = load_rules()


def synth(menh: str, stars: dict, than: str | None = None, tuan=(), triet=(),
          year_stem: str = "giap", hour: str = "ty", life_stage: dict | None = None, gender: str = "male") -> dict:
    """Lá số tổng hợp: stars = {chi: ["sao", "sao:M", …]}, life_stage = {chi: "truong_sinh", …}."""
    palaces = []
    for b in BRANCHES:
        items = []
        for spec in stars.get(b, []):
            spec, _, host = spec.partition("@")  # "hoa_ky@thai_duong": Hóa của sao gốc
            sid, _, bri = spec.partition(":")
            items.append({"id": sid, "kind": "main" if sid in MAIN_STARS else "minor", "brightness": bri or None})
            if host:
                items[-1]["transforms"] = host
        palaces.append({"branch": b, "name": PALACE_NAMES[(BRANCHES.index(b) - BRANCHES.index(menh)) % 12], "stars": items,
                        "life_stage": (life_stage or {}).get(b)})
    return {"meta": {"input": {"gender": gender}}, "palaces": palaces, "center": {"body_branch": than or menh, "tuan": list(tuan), "triet": list(triet),
                                           "stem_branch": {"year": f"{year_stem}_ty", "hour": f"giap_{hour}"}}}


def _notes(matches: list[dict]) -> list[str]:
    return sorted(e["note_key"].rsplit(".", 1)[-1] for e in matches[0]["effects"])


CASES = [(r, i, t) for r in RULES for i, t in enumerate(r["tests"])]


@pytest.mark.parametrize(("rule", "i", "case"), CASES, ids=[f"{r['id']}-{i}" for r, i, _ in CASES])
def test_rule_case(rule, i, case):
    chart = synth(case["menh"], case.get("stars", {}), case.get("than"), case.get("tuan", ()), case.get("triet", ()),
                  case.get("year_stem", "giap"), case.get("hour", "ty"), case.get("life_stage"),
                  case.get("gender", case.get("real_chart", {}).get("gender", "male")))
    # rule xét cung khác Mệnh (vd Điền Trạch): `at` là địa chi của cung đó
    matches = [m for m in match_rule(rule, chart) if m["branch"] == case.get("at", case["menh"])]
    assert bool(matches) == case["expect"], case.get("note", "")
    if case["expect"]:
        assert _notes(matches) == sorted(case["notes"])
        assert sorted(e["effect"] for e in matches[0]["effects"]) == sorted(case["effects"])


@pytest.mark.parametrize(("rule", "i", "case"), CASES, ids=[f"{r['id']}-{i}" for r, i, _ in CASES])
def test_rule_case_on_real_chart(rule, i, case):
    """Cùng kết quả trên lá engine dựng từ `real_chart`; sao, đắc tính, Tuần Triệt ghi trong ca test phải có thật."""
    given = case["real_chart"]
    chart = build_chart(ChartInput(dob=date.fromisoformat(given["dob"]), hour=given["hour"], gender=given["gender"]))
    center = chart["center"]
    assert center["life_branch"] == case["menh"]
    assert center["body_branch"] == case.get("than", center["body_branch"])
    assert set(case.get("tuan", ())) <= set(center["tuan"])
    assert set(case.get("triet", ())) <= set(center["triet"])
    natal = {(p["branch"], s["id"]): s for p in chart["palaces"] for s in p["stars"] if not s.get("flowing")}
    for branch, specs in case.get("stars", {}).items():
        for spec in specs:
            spec, _, host = spec.partition("@")
            star, _, brightness = spec.partition(":")
            placed = natal[branch, star]
            assert not brightness or placed["brightness"] == brightness, (branch, spec)
            assert not host or placed["transforms"] == host, (branch, spec, host)
    matches = [m for m in match_rule(rule, chart) if m["branch"] == case.get("at", case["menh"])]
    assert bool(matches) == case["expect"], case.get("note", "")
    if case["expect"]:
        assert _notes(matches) == sorted(case["notes"])


def test_thirty_patterns_unique_ids():
    ids = [r["id"] for r in RULES]
    assert len(ids) == len(set(ids)) >= 30
    assert all(r["name_key"] == f"pattern.{r['id']}" for r in RULES)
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


def test_primitive_year_stem_hour_life_stage():
    chart = synth("ty", {"ngo": ["thien_ma"]}, year_stem="tan", hour="mao", life_stage={"ty": "de_vuong", "ngo": "tuyet"})
    ctx = Context(chart, "ty")
    assert evaluate({"year_stem_in": ["at", "tan"]}, ctx)[0]
    assert not evaluate({"year_stem_in": ["giap"]}, ctx)[0]
    assert evaluate({"birth_hour_in": ["mao", "thin"]}, ctx)[0]
    assert not evaluate({"birth_hour_in": ["ty"]}, ctx)[0]
    assert evaluate({"life_stage_in": {"stages": ["de_vuong"]}}, ctx)[0]
    assert evaluate({"life_stage_in": {"stages": ["tuyet"], "star": "thien_ma"}}, ctx)[0]
    assert not evaluate({"life_stage_in": {"stages": ["tuyet"], "star": "loc_ton"}}, ctx)[0]


def test_primitive_gender():
    ctx = Context(synth("ty", {}, gender="female"), "ty")
    assert evaluate({"gender": "female"}, ctx)[0]
    assert not evaluate({"gender": "male"}, ctx)[0]
    with pytest.raises(ValueError, match="male|female"):
        evaluate({"gender": "nu"}, ctx)
    real = build_chart(ChartInput(dob=date(1990, 5, 10), hour=5, gender="female"))
    assert evaluate({"gender": "female"}, Context(real, real["center"]["life_branch"]))[0]


def test_phu_the_modifier_by_gender():
    # Test YAML chỉ so hướng raise/lower; ở đây kiểm đúng ghi chú theo giới (cùng cấu hình sao, đổi giới)
    rules = {r["id"]: r for r in RULES}
    stars = {"ngo": ["thai_duong:M", "thien_khoi"], "tuat": ["huu_bat", "van_khuc:D"], "dan": ["thien_viet"]}
    for gender, tail in (("female", "nu_mieu_vuong_gap_cat"), ("male", "nam_mieu_vuong_gap_cat")):
        m = match_rule(rules["thai_duong_phu_the"], synth("than", stars, gender=gender))[0]
        assert [e["note_key"].split(".")[-1] for e in m["effects"]] == [tail]
    moon = {"tuat": ["thai_am:M"]}
    for gender, tails in (("male", ["nam_mieu_vuong"]), ("female", [])):
        m = match_rule(rules["thai_am_phu_the"], synth("ty", moon, gender=gender))[0]
        assert [e["note_key"].split(".")[-1] for e in m["effects"]] == tails


def test_new_primitives_on_real_chart():
    chart = build_chart(ChartInput(dob=date(1990, 5, 10), hour=5, gender="male"))  # Canh Ngọ, giờ Tỵ
    ctx = Context(chart, chart["center"]["life_branch"])
    assert evaluate({"year_stem_in": ["canh"]}, ctx)[0]
    assert evaluate({"birth_hour_in": ["ti"]}, ctx)[0]
    assert evaluate({"life_stage_in": {"stages": [ctx.palace["life_stage"]]}}, ctx)[0]


def test_primitive_la_bao_loi():
    ctx = Context(synth("ty", {}), "ty")
    with pytest.raises(ValueError, match="không hỗ trợ"):
        evaluate({"missing": 1}, ctx)


def test_sat_pha_tham_tren_la_so_that():
    # Golden 1994: Mệnh Thân Thất Sát, tam phương có Phá Quân (Tý), Tham Lang (Thìn)
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    m = next(m for m in match_rules(chart)["matches"] if m["rule_id"] == "sat_pha_tham")
    assert m["palace"] == "menh"
    assert {"f.menh.that_sat", "f.quan_loc.pha_quan", "f.tai_bach.tham_lang", "f.menh.trine"} <= set(m["evidence_fact_ids"])


def test_transforms_distinguish_natal_star():
    chart = synth("ngo", {"ngo": ["vu_khuc:V", "thien_phu:M", "hoa_quyen@vu_khuc"], "dan": ["hoa_ky@thai_am"]})
    ctx = Context(chart, "ngo")
    assert evaluate({"transforms": {"transformation": "hoa_quyen", "star": "vu_khuc"}}, ctx)[0]
    assert not evaluate({"transforms": {"transformation": "hoa_quyen", "star": "thien_phu"}}, ctx)[0]
    assert not evaluate({"transforms": {"transformation": "hoa_ky", "star": "thai_am"}}, ctx)[0], "Hóa Kỵ không ở cung này"
    assert evaluate({"transforms": {"transformation": "hoa_ky", "star": "thai_am", "where": "trine"}}, ctx)[0]


def test_in_palace_checks_condition_at_other_palace():
    # Mệnh ở Ngọ thì Tật Ách ở Sửu (cách Mệnh 7 theo thứ tự PALACE_NAMES)
    tat_ach = BRANCHES[(BRANCHES.index("ngo") + PALACE_NAMES.index("tat_ach")) % 12]
    chart = synth("ngo", {"ngo": ["tu_vi:M"]})
    ctx = Context(chart, tat_ach)
    ok, ev = evaluate({"in_palace": {"palace": "menh", "when": {"palace_has": "tu_vi"}}}, ctx)
    assert ok and ev == {"f.menh.tu_vi"}
    assert not evaluate({"in_palace": {"palace": "menh", "when": {"palace_has": "pha_quan"}}}, ctx)[0]
    assert not evaluate({"palace_has": "tu_vi"}, ctx)[0], "điều kiện thường vẫn xét tại cung hiện tại"


def test_six_harmony_checks_condition_at_paired_palace():
    # Tý–Sửu, Dần–Hợi, Mão–Tuất, Thìn–Dậu, Tỵ–Thân, Ngọ–Mùi
    for a, b in (("ty", "suu"), ("dan", "hoi"), ("mao", "tuat"), ("thin", "dau"), ("ti", "than"), ("ngo", "mui")):
        for x, y in ((a, b), (b, a)):
            ctx = Context(synth(x, {y: ["loc_ton"]}), x)
            assert evaluate({"six_harmony": {"palace_has": "loc_ton"}}, ctx)[0], (x, y)
            assert not evaluate({"six_harmony": {"palace_has": "hoa_loc"}}, ctx)[0]


DSL_OPS = {"palace_has", "palace_has_all", "palace_has_any", "trine_has_all", "trine_has_any", "opposite_has_any", "flank",
           "branch_in", "no_main_star", "is_body", "void", "void_on", "brightness_in", "star_at", "one_per_palace",
           "same_palace", "count_at_least", "transforms", "in_palace", "six_harmony", "year_stem_in", "birth_hour_in", "gender", "life_stage_in",
           "all", "any", "not"}


def _ops(cond, out: set[str]) -> set[str]:
    (op, arg), = cond.items()
    out.add(op)
    if op in ("all", "any"):
        for c in arg:
            _ops(c, out)
    elif op in ("not", "six_harmony"):
        _ops(arg, out)
    elif op == "in_palace":
        _ops(arg["when"], out)
    if isinstance(arg, dict) and "where" in arg:
        assert arg["where"] in ("palace", "trine")
    return out


def test_rule_dsl_english():
    from tuvi_engine.combos import load_combos

    ops: set[str] = set()
    effects = set()
    for rule in load_rules()[0]:
        _ops(rule["when"], ops)
        for m in rule.get("modifiers", []):
            _ops(m["if"], ops)
            effects.add(m["effect"])
    for combo in load_combos():
        _ops(combo["when"], ops)
    assert ops <= DSL_OPS, ops - DSL_OPS
    assert effects == {"raise", "lower"}


# --- sources có cấu trúc (docs/decisions/013-nguon-rule.md) ---
from tuvi_engine.classics import find  # noqa: E402
from tuvi_engine.rules import SOURCE_WORKS, validate_sources  # noqa: E402


@pytest.mark.parametrize("rule", RULES, ids=[r["id"] for r in RULES])
def test_rule_has_sources(rule):
    assert rule.get("sources")
    assert {s["work"] for s in rule["sources"]} <= SOURCE_WORKS


@pytest.mark.parametrize("rule", RULES, ids=[r["id"] for r in RULES])
def test_chinese_quotes_exist_in_corpus(rule):
    for s in rule["sources"]:
        if s["work"] == "quanshu_zh":
            assert find(s["quote_zh"]), s["quote_zh"]
            assert s["loc"] in {sec for _, sec in find(s["quote_zh"])}, s


def test_rule_with_only_convention_is_allowed():
    validate_sources([{"work": "convention", "note": "tên cách theo thông lệ Tử Vi Việt"}])


@pytest.mark.parametrize("bad", [
    [],
    [{"work": "sach_khac"}],
    [{"work": "quanshu_vi"}],
    [{"work": "quanshu_vi", "loc": "149"}],
    [{"work": "quanshu_zh", "loc": "太微賦"}],
    [{"work": "quanshu_zh", "quote_zh": " ", "loc": "太微賦"}],
    [{"work": "convention"}],
    [{"work": "inference", "note": "  "}],
])
def test_invalid_sources_rejected(bad):
    with pytest.raises(ValueError):
        validate_sources(bad)


def test_rule_without_sources_rejected():
    from tuvi_engine.rules import _validate

    rule = {k: v for k, v in RULES[0].items() if k != "sources"}
    with pytest.raises(ValueError, match="x.yaml.*sources"):
        _validate(rule, "x.yaml")


def test_numeric_page_reported_as_value_error():
    with pytest.raises(ValueError, match="tr.N"):
        validate_sources([{"work": "quanshu_vi", "loc": 142}])


def test_sweep_rejects_unknown_rule_id():
    root = Path(__file__).parents[1]
    run = subprocess.run([sys.executable, "tools/sweep_rules.py", "--rule", "no_such_rule"], cwd=root, capture_output=True, text=True)
    assert run.returncode == 2
    assert "no_such_rule" in run.stderr
