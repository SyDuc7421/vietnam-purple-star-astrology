from datetime import date

import pytest

from tuvi_engine.normalize import ChartInput, normalize, tz_offset


def test_tz_offset_per_historical_table():
    # SPEC §5.2
    assert tz_offset(date(1930, 1, 1), "north") == 7
    assert tz_offset(date(1944, 6, 1), "south") == 8
    assert tz_offset(date(1945, 5, 1), "north") == 9
    assert tz_offset(date(1946, 1, 1), "south") == 7
    assert tz_offset(date(1965, 1, 1), "north") == 8
    # từ 08/08/1967 miền Bắc về +7, miền Nam vẫn +8
    assert tz_offset(date(1968, 1, 29), "north") == 7
    assert tz_offset(date(1968, 1, 29), "south") == 8
    assert tz_offset(date(2026, 10, 1), "south") == 7


def test_tet_mau_than_1968_differs_by_region():
    # Golden bắt buộc (SPEC §5.2): Tết Mậu Thân ra hai ngày khác nhau cho bac / nam
    bac = normalize(ChartInput(dob=date(1968, 1, 29), hour=6, gender="male", region="north"))
    nam = normalize(ChartInput(dob=date(1968, 1, 29), hour=6, gender="male", region="south"))
    assert (bac.lunar_d, bac.lunar_m, bac.lunar_y) == (1, 1, 1968)
    assert (nam.lunar_m, nam.lunar_y) == (12, 1967)


def test_late_rat_hour_counts_next_day():
    n = normalize(ChartInput(dob=date(2026, 9, 30), hour=0, gender="male", late_rat_hour=True))
    assert n.solar == date(2026, 10, 1)
    assert n.late_rat_hour is True


def test_late_rat_hour_only_for_ty_hour():
    with pytest.raises(ValueError, match="INVALID_HOUR"):
        normalize(ChartInput(dob=date(2026, 9, 30), hour=3, gender="male", late_rat_hour=True))


@pytest.mark.parametrize(
    ("dob", "hour"),
    [(date(1899, 12, 31), 0), (date(2101, 1, 1), 0)],
)
def test_ngoai_khoang_1900_2100(dob, hour):
    with pytest.raises(ValueError, match="INVALID_DATE"):
        normalize(ChartInput(dob=dob, hour=hour, gender="male"))


def test_gio_ngoai_0_11():
    with pytest.raises(ValueError, match="INVALID_HOUR"):
        normalize(ChartInput(dob=date(2000, 1, 1), hour=12, gender="male"))


def test_slug_distinguishes_ty_and_ti():
    from tuvi_engine.text import slug

    assert slug("Tý") == "ty"
    assert slug("Tỵ") == "ti"
    assert slug("Tị") == "ti"
