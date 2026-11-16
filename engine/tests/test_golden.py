"""Golden test (SPEC §10.1): lá số tham chiếu nhập tay. Metric: % vị trí sao khớp; yêu cầu 100%.

Không so ngũ hành sao (P7 chưa chốt). Thiên bàn chỉ so các trường có trong nguồn.
`known_diffs` trong file golden: chỗ nguồn được đánh giá là sai, bỏ qua khi so (kèm lý do):
    {"center": ["tuan"], "stars": ["co_than"], "reason": "..."}
Đắc tính ở các ô trong `BRIGHTNESS_BOOK` theo sách, không theo nguồn (docs/decisions/008, 009).
"""

import json
from datetime import date
from pathlib import Path

import pytest

from tuvi_engine.chart import build_chart
from tuvi_engine.normalize import ChartInput
from tuvi_engine.stars import BRIGHTNESS_BOOK

GOLDEN = sorted((Path(__file__).parent / "golden").glob("*.json"))


def _key(s: dict) -> tuple:
    return (s["id"], s.get("brightness") or "", s["polarity"] or "", bool(s.get("flowing")))


def _expected_key(s: dict, branch: str) -> tuple:
    book = BRIGHTNESS_BOOK.get(s["id"], {}).get(branch)
    return _key({**s, "brightness": book} if book and not s.get("flowing") else s)


def _actual(chart: dict) -> tuple[dict, dict]:
    tb = chart["center"]
    center = {
        "lunar": {"m": tb["lunar"]["m"], "d": tb["lunar"]["d"]},
        "stem_branch": tb["stem_branch"],
        "yin_yang": tb["yin_yang"],
        "nayin": tb["nayin"],
        "cuc": tb["cuc"]["id"],
        "life_ruler": tb["life_ruler"],
        "body_ruler": tb["body_ruler"],
        "yin_yang_harmony": tb["yin_yang_harmony"],
        "life_branch": tb["life_branch"],
        "body_branch": tb["body_branch"],
        "tuan": tb["tuan"],
        "triet": tb["triet"],
    }
    palaces = {
        p["branch"]: {
            "name": p["name"],
            "stem": p["stem"],
            "is_body": p["is_body"],
            "decade_start": p["decade_start"],
            "minor_limit_branch": p["minor_limit_branch"],
            "life_stage": p["life_stage"],
            "stars": sorted(map(_key, p["stars"])),
        }
        for p in chart["palaces"]
    }
    return center, palaces


@pytest.mark.parametrize("path", GOLDEN, ids=lambda p: p.stem)
def test_golden(path: Path):
    g = json.loads(path.read_text("utf-8"))
    inp = g["input"]
    chart = build_chart(
        ChartInput(
            dob=date.fromisoformat(inp["dob"]),
            hour=inp["hour"],
            gender=inp["gender"],
            region=inp["region"],
            late_rat_hour=inp["late_rat_hour"],
            view_year=inp["view_year"],
        )
    )
    tb, palaces = _actual(chart)
    known = g.get("known_diffs", {})
    skip_stars = set(known.get("stars", []))
    exp_tb = {k: v for k, v in g["expected"]["center"].items() if k not in known.get("center", [])}
    # can chi: chỉ so các trường nguồn có (Tý muộn bỏ ngày/giờ)
    tb["stem_branch"] = {k: tb["stem_branch"][k] for k in exp_tb.get("stem_branch", {})}
    assert {k: tb[k] for k in exp_tb} == exp_tb

    errors, total, ok = [], 0, 0
    for b, exp in g["expected"]["palaces"].items():
        got = palaces[b]
        for field in ("name", "stem", "is_body", "decade_start", "minor_limit_branch", "life_stage"):
            if got[field] != exp[field]:
                errors.append(f"{b}.{field}: {got[field]!r} != {exp[field]!r}")
        got["stars"] = [s for s in got["stars"] if s[0] not in skip_stars]
        exp_stars = sorted(_expected_key(s, b) for s in exp["stars"] if s["id"] not in skip_stars)
        total += len(exp_stars)
        ok += sum(1 for s in exp_stars if s in got["stars"])
        missing = sorted(set(exp_stars) - set(got["stars"]))
        extra = sorted(set(got["stars"]) - set(exp_stars))
        if missing or extra:
            errors.append(f"{b}: thiếu {missing} · thừa {extra}")
    assert not errors, f"khớp {ok}/{total} sao\n" + "\n".join(errors)
