"""Ground truth lịch âm Việt Nam (UTC+7) ở các năm Tết Việt lệch Tết Trung Quốc.

Giá trị theo thuật toán Hồ Ngọc Đức (https://www.informatik.uni-leipzig.de/~duc/amlich/),
là chuẩn lịch Việt. Đối chiếu nguồn ngoài (18/12/2026):
- en.wikipedia.org/wiki/Tết: năm 1985 Việt Nam đón Tết sớm hơn Trung Quốc một tháng;
  bảng năm Tuất ghi Tết 2030 là 2 February 2030.
- Cùng thuật toán với timeZone=8 phải ra đúng Tết Trung Quốc đã biết (test cuối).
"""
from datetime import date

import pytest

from lasotuvi.Lich_HND import S2L
from tuvi_engine.chart import build_chart
from tuvi_engine.normalize import ChartInput

CASES = [  # (dương lịch) -> (ngày, tháng, năm âm, nhuận)
    ((20, 1, 1985), (30, 12, 1984, 0)),
    ((21, 1, 1985), (1, 1, 1985, 0)),   # Tết Việt; Tết Trung Quốc là 20/02/1985
    ((20, 2, 1985), (1, 2, 1985, 0)),
    ((21, 3, 1985), (1, 2, 1985, 1)),   # tháng 2 nhuận
    ((19, 4, 1985), (30, 2, 1985, 1)),
    ((20, 4, 1985), (1, 3, 1985, 0)),
    ((16, 2, 2007), (29, 12, 2006, 0)),
    ((17, 2, 2007), (1, 1, 2007, 0)),   # Trung Quốc 18/02
    ((1, 2, 2030), (29, 12, 2029, 0)),
    ((2, 2, 2030), (1, 1, 2030, 0)),    # Trung Quốc 03/02
    ((17, 2, 2053), (29, 12, 2052, 0)),
    ((18, 2, 2053), (1, 1, 2053, 0)),   # Trung Quốc 19/02
]


@pytest.mark.parametrize(("solar", "lunar"), CASES)
def test_s2l_vietnam(solar, lunar):
    assert tuple(S2L(*solar, timeZone=7)) == lunar


@pytest.mark.parametrize("solar", [(20, 2, 1985), (18, 2, 2007), (3, 2, 2030), (19, 2, 2053)])
def test_same_algorithm_utc8_gives_chinese_new_year(solar):
    d, m, _, leap = S2L(*solar, timeZone=8)
    assert (d, m, leap) == (1, 1, 0)


def _center(dob):
    c = build_chart(ChartInput(dob=dob, hour=1, gender="male", view_year=2026))
    return c["center"]


def test_year_stem_at_tet_boundary():
    assert _center(date(2007, 2, 17))["stem_branch"]["year"] == "dinh_hoi"
    assert _center(date(2007, 2, 16))["stem_branch"]["year"] == "binh_tuat"


def test_1985_vietnam_first_month_where_china_is_still_last_month():
    c = _center(date(1985, 2, 10))
    assert (c["lunar"]["y"], c["lunar"]["m"], c["lunar"]["leap"]) == (1985, 1, 0)
    assert c["stem_branch"]["year"] == "at_suu"
    assert c["stem_branch"]["month"] == "mau_dan"
