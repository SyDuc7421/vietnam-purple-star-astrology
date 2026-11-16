"""[7] combos: tổ hợp sao tại một cung (vd Thái Dương gặp Thiên Hình, Hóa Kỵ ở Phụ Mẫu), dùng cho luận giải (SPEC §7.1).

Entry KB ở <kb>/combos/<sao chủ>/<id>.md, key `combo.<id>`. Front-matter thêm:
  scope (cung xét), when (DSL của rules.py, xét tại cung scope), tests (dương/âm, như kb/verses).
Nội dung cụ thể hơn star_palace: biểu hiện trong chủ đề của cung, mức nặng nhẹ, cách ứng xử.
"""

from functools import cache

from tuvi_engine.chart import PALACE_NAMES
from tuvi_engine.kb import load_kb
from tuvi_engine.rules import Context, evaluate

PREFIX = "combo."


@cache
def load_combos() -> tuple[dict, ...]:
    entries, _ = load_kb()
    combos = []
    for key, e in sorted(entries.items()):
        if not key.startswith(PREFIX):
            continue
        missing = {"scope", "when", "tests"} - e.keys()
        if missing:
            raise ValueError(f"{key}: thiếu {sorted(missing)}")
        if e["scope"] not in PALACE_NAMES:
            raise ValueError(f"{key}: scope phải là tên cung")
        if {t["expect"] for t in e["tests"]} != {True, False}:
            raise ValueError(f"{key}: cần ≥ 1 test dương và ≥ 1 test âm")
        combos.append(e)
    return tuple(combos)


def combo_matches(combo: dict, chart: dict, branch: str) -> bool:
    return evaluate(combo["when"], Context(chart, branch))[0]


def match_combos(chart: dict, palace: str) -> list[str]:
    """Key các tổ hợp có scope = `palace` và điều kiện đúng tại cung đó."""
    branch = next(p["branch"] for p in chart["palaces"] if p["name"] == palace)
    return [c["key"] for c in load_combos() if c["scope"] == palace and combo_matches(c, chart, branch)]


def match_combos_all(chart: dict) -> list[dict]:
    """Mọi tổ hợp khớp trên lá số: [{key, palace, branch}] (panel cung)."""
    by_name = {p["name"]: p["branch"] for p in chart["palaces"]}
    return [
        {"key": c["key"], "palace": c["scope"], "branch": by_name[c["scope"]]}
        for c in load_combos()
        if combo_matches(c, chart, by_name[c["scope"]])
    ]
