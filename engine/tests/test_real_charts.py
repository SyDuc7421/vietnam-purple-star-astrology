"""Mọi rule cách cục và câu phú phải khớp ít nhất một lá số thật.

Test trong YAML dựng lá số tay nên có thể đặt sao ở chỗ an sao không bao giờ tạo ra
(vd Thái Âm và Vũ Khúc luôn lệch tam phương). Quét mười năm (đủ 10 can), mỗi 7 ngày, đủ 12 giờ.
Mỗi test YAML ghi `real_chart`: lá thật chứa đúng cấu hình test (sao, đắc tính, Hóa, Tuần Triệt…).
"""

from datetime import date, timedelta

from tuvi_engine.chart import build_chart
from tuvi_engine.normalize import ChartInput
from tuvi_engine.verses import load_verses, verse_matches
from tuvi_engine.rules import load_rules, match_rule


def test_rules_and_verses_match_real_charts():
    rules, verses = list(load_rules()[0]), list(load_verses())
    d = date(1984, 2, 2)
    while d < date(1994, 2, 10) and (rules or verses):
        for h in range(12):
            # xen kẽ giới tính theo giờ (an sao không đổi theo giới), để rule có điều kiện gender cũng được quét
            chart = build_chart(ChartInput(dob=d, hour=h, gender="male" if (d.toordinal() + h) % 2 else "female"))
            branch = {p["name"]: p["branch"] for p in chart["palaces"]}
            rules = [r for r in rules if not match_rule(r, chart)]
            verses = [v for v in verses if not verse_matches(v, chart, branch[v["scope"]])]
        d += timedelta(days=7)
    assert not rules, f"rule không bao giờ khớp: {[r['id'] for r in rules]}"
    assert not verses, f"câu phú không bao giờ khớp: {[v['id'] for v in verses]}"


def _occurs(case: dict, chart: dict) -> bool:
    """Cấu hình test (sao, đắc tính, Hóa của sao gốc, Tuần Triệt, Thân, can, giờ, Trường Sinh) có trong lá thật."""
    c = chart["center"]
    menh = next(p["branch"] for p in chart["palaces"] if p["name"] == "menh")
    if case["menh"] != menh or case.get("than", c["body_branch"]) != c["body_branch"]:
        return False
    if not (set(case.get("tuan", ())) <= set(c["tuan"]) and set(case.get("triet", ())) <= set(c["triet"])):
        return False
    if "year_stem" in case and c["stem_branch"]["year"].split("_")[0] != case["year_stem"]:
        return False
    if "hour" in case and c["stem_branch"]["hour"].split("_")[1] != case["hour"]:
        return False
    if "gender" in case and chart["meta"]["input"]["gender"] != case["gender"]:
        return False
    by = {p["branch"]: p for p in chart["palaces"]}
    if any(by[b].get("life_stage") != s for b, s in (case.get("life_stage") or {}).items()):
        return False
    for b, specs in (case.get("stars") or {}).items():
        stars = {s["id"]: s for s in by[b]["stars"] if not s.get("flowing")}
        for spec in specs:
            spec, _, host = spec.partition("@")
            sid, _, bri = spec.partition(":")
            s = stars.get(sid)
            if not s or (bri and s.get("brightness") != bri) or (host and s.get("transforms") != host):
                return False
    return True


def test_rule_cases_occur_on_real_charts():
    # Test YAML dựng lá tay, nên mỗi test ghi `real_chart` (dob, hour, gender): lá thật chứa đúng cấu hình đó
    bad = []
    for r in load_rules()[0]:
        for i, t in enumerate(r["tests"]):
            src = t.get("real_chart")
            chart = src and build_chart(ChartInput(dob=date.fromisoformat(src["dob"]), hour=src["hour"],
                                                   gender=src["gender"]))
            if not chart or not _occurs(t, chart):
                bad.append(f"{r['id']}#{i}")
    assert not bad, f"test thiếu real_chart hoặc lá đó không có cấu hình test: {bad}"
