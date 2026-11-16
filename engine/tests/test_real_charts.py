"""Mọi rule cách cục và câu phú phải khớp ít nhất một lá số thật.

Test trong YAML dựng lá số tay nên có thể đặt sao ở chỗ an sao không bao giờ tạo ra
(vd Thái Âm và Vũ Khúc luôn lệch tam phương). Quét mười năm (đủ 10 can), mỗi 7 ngày, đủ 12 giờ.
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
            chart = build_chart(ChartInput(dob=d, hour=h, gender="male"))
            branch = {p["name"]: p["branch"] for p in chart["palaces"]}
            rules = [r for r in rules if not match_rule(r, chart)]
            verses = [v for v in verses if not verse_matches(v, chart, branch[v["scope"]])]
        d += timedelta(days=7)
    assert not rules, f"rule không bao giờ khớp: {[r['id'] for r in rules]}"
    assert not verses, f"câu phú không bao giờ khớp: {[v['id'] for v in verses]}"
