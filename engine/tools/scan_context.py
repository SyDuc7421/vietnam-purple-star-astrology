"""Quét context luận giải trên nhiều lá số: kích thước theo section, key KB còn thiếu, section lỗi.

    uv run python tools/scan_context.py [--years 1960-2019] [--hours 0,3,6,9] [--sections all|tong_quan,luu_nien,...] [--top 40]

Dùng để biết KB thiếu entry nào (xếp theo số lá số gặp) và section nào quá lớn trước khi gọi model.
"""

import argparse
import sys
from collections import Counter, defaultdict
from datetime import date

from tuvi_engine.chart import build_chart
from tuvi_engine.context import PALACES, SECTIONS, TOPICS, build_context
from tuvi_engine.normalize import ChartInput

ALL_SECTIONS = [*SECTIONS, *(f"cung.{p}" for p in PALACES), *(f"chu_de.{t}" for t in TOPICS)]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--years", default="1960-2019")
    ap.add_argument("--hours", default="0,3,6,9")
    ap.add_argument("--sections", default="all")
    ap.add_argument("--view-year", type=int, default=2026)
    ap.add_argument("--top", type=int, default=40)
    args = ap.parse_args()
    y0, y1 = (int(x) for x in args.years.split("-"))
    hours = [int(h) for h in args.hours.split(",")]
    sections = ALL_SECTIONS if args.sections == "all" else args.sections.split(",")

    size: dict[str, list[int]] = defaultdict(list)
    missing: Counter[str] = Counter()
    missing_charts: dict[str, set[str]] = defaultdict(set)
    errors: Counter[str] = Counter()
    n = 0
    for y in range(y0, y1 + 1):
        for m, d in ((2, 10), (7, 20)):
            for h in hours:
                for g in ("male", "female"):
                    chart = build_chart(ChartInput(dob=date(y, m, d), hour=h, gender=g, view_year=args.view_year))
                    cid = f"{y}-{m:02d}-{d:02d}/{h}/{g}"
                    n += 1
                    for sec in sections:
                        try:
                            ctx = build_context(chart, sec)
                        except ValueError as e:
                            errors[f"{sec}: {str(e).split(':')[0]}"] += 1
                            continue
                        size[sec].append(sum(len(e["body"]) for e in ctx["kb"]))
                        for k in ctx["kb_missing"]:
                            missing[k] += 1
                            missing_charts[k].add(cid)
    print(f"{n} lá số × {len(sections)} section\n")
    print("Kích thước KB (ký tự): section  trung bình  lớn nhất  số entry trung bình")
    for sec in sections:
        if size[sec]:
            print(f"  {sec:28s} {sum(size[sec]) // len(size[sec]):7d} {max(size[sec]):8d}")
    if errors:
        print("\nLỗi:")
        for k, v in errors.most_common():
            print(f"  {v:6d}  {k}")
    print(f"\nKey KB thiếu ({len(missing)} key, xếp theo số lần gặp; số lá số gặp trong ngoặc):")
    for k, v in missing.most_common(args.top):
        print(f"  {v:6d} ({len(missing_charts[k]):4d})  {k}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
