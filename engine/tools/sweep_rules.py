"""Quét lá số thật, in tỉ lệ khớp từng rule và từng modifier (như đợt review 14–15).

    uv run python tools/sweep_rules.py [--rule <id> ...]

Ngày sinh 1944-01-26 đến trước 2004-01-25, bước 11 ngày, 12 giờ mỗi ngày, giới tính xen kẽ
(khoảng 23.900 lá). Tỉ lệ rule = phần lá có rule khớp ít nhất một lần; tỉ lệ modifier tính
trên số lá rule khớp. Dùng để ghi "Khớp x% lá quét" trong definition và checklist.
"""

import argparse
from collections import Counter
from datetime import date, timedelta

from tuvi_engine.chart import build_chart
from tuvi_engine.normalize import ChartInput
from tuvi_engine.rules import load_rules, match_rules

START, END, STEP = date(1944, 1, 26), date(2004, 1, 25), timedelta(days=11)


def charts():
    d = START
    while d < END:
        for hour in range(12):
            yield build_chart(ChartInput(dob=d, hour=hour, gender="male" if (hour + d.toordinal()) % 2 else "female"))
        d += STEP


def sweep(rule_ids: set[str] | None) -> tuple[int, Counter, dict[str, Counter]]:
    total, hits, mods = 0, Counter(), {}
    for chart in charts():
        total += 1
        seen: dict[str, set[str]] = {}
        for m in match_rules(chart)["matches"]:
            if rule_ids and m["rule_id"] not in rule_ids:
                continue
            seen.setdefault(m["rule_id"], set()).update(e["note_key"].rsplit(".", 1)[-1] for e in m["effects"])
        for rid, notes in seen.items():
            hits[rid] += 1
            mods.setdefault(rid, Counter()).update(notes)
    return total, hits, mods


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--rule", action="append", help="chỉ in các rule này")
    args = ap.parse_args()
    known = {r["id"] for r in load_rules()[0]}
    wanted = set(args.rule) if args.rule else None
    if wanted and wanted - known:
        ap.error(f"không có rule: {', '.join(sorted(wanted - known))}")
    total, hits, mods = sweep(wanted)
    ids = sorted(wanted) if wanted else [r["id"] for r in load_rules()[0]]
    print(f"{total} lá")
    for rid in ids:
        n = hits[rid]
        detail = ", ".join(f"{k} {100 * v / n:.0f}%" for k, v in mods.get(rid, Counter()).most_common()) if n else ""
        print(f"{rid}\t{100 * n / total:.2f}%\t{detail}")


if __name__ == "__main__":
    main()
