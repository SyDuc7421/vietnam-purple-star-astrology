"""Golden test (SPEC §10.1): lá số tham chiếu nhập tay. Metric: % vị trí sao khớp; yêu cầu 100%.

Không so ngũ hành sao (P7 chưa chốt). Thiên bàn chỉ so các trường có trong nguồn.
"""

import json
from datetime import date
from pathlib import Path

import pytest

from tuvi_engine.chart import build_chart
from tuvi_engine.normalize import ChartInput

GOLDEN = sorted((Path(__file__).parent / "golden").glob("*.json"))


def _key(s: dict) -> tuple:
    return (s["id"], s.get("brightness") or "", s["polarity"] or "", bool(s.get("luu")))


def _actual(chart: dict) -> tuple[dict, dict]:
    tb = chart["thien_ban"]
    thien_ban = {
        "lunar": {"m": tb["lunar"]["m"], "d": tb["lunar"]["d"]},
        "can_chi": tb["can_chi"],
        "am_duong": tb["am_duong"],
        "ban_menh": tb["ban_menh"],
        "cuc": tb["cuc"]["id"],
        "menh_chu": tb["menh_chu"],
        "than_chu": tb["than_chu"],
        "thuan_nghich": tb["thuan_nghich"],
        "cung_menh": tb["cung_menh"],
        "cung_than": tb["cung_than"],
        "tuan": tb["tuan"],
        "triet": tb["triet"],
    }
    palaces = {
        p["branch"]: {
            "name": p["name"],
            "stem": p["stem"],
            "is_than": p["is_than"],
            "dai_han": p["dai_han"],
            "tieu_han": p["tieu_han"],
            "trang_sinh": p["trang_sinh"],
            "stars": sorted(map(_key, p["stars"])),
        }
        for p in chart["palaces"]
    }
    return thien_ban, palaces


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
            ty_muon=inp["ty_muon"],
            view_year=inp["view_year"],
        )
    )
    tb, palaces = _actual(chart)
    exp_tb = g["expected"]["thien_ban"]
    assert {k: tb[k] for k in exp_tb} == exp_tb

    errors, total, ok = [], 0, 0
    for b, exp in g["expected"]["palaces"].items():
        got = palaces[b]
        for field in ("name", "stem", "is_than", "dai_han", "tieu_han", "trang_sinh"):
            if got[field] != exp[field]:
                errors.append(f"{b}.{field}: {got[field]!r} != {exp[field]!r}")
        exp_stars = sorted(map(_key, exp["stars"]))
        total += len(exp_stars)
        ok += sum(1 for s in exp_stars if s in got["stars"])
        missing = sorted(set(exp_stars) - set(got["stars"]))
        extra = sorted(set(got["stars"]) - set(exp_stars))
        if missing or extra:
            errors.append(f"{b}: thiếu {missing} · thừa {extra}")
    assert not errors, f"khớp {ok}/{total} sao\n" + "\n".join(errors)
