"""Patch trong fork lasotuvi (SPEC §5.3). Mỗi patch có test trước khi sửa."""

import warnings
from pathlib import Path

import lasotuvi
import pytest
from lasotuvi.AmDuong import timPhaToai
from lasotuvi.App import lapDiaBan
from lasotuvi.DiaBan import diaBan

TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI = range(1, 13)


def palace_of(db, star_name: str) -> list[int]:
    return [c.cungSo for c in db.thapNhiCung[1:] for s in c.cungSao if s["saoTen"] == star_name]


# P3: Phá Toái an theo chi năm — Tý Ngọ Mão Dậu → Tỵ; Dần Thân Tỵ Hợi → Dậu; Thìn Tuất Sửu Mùi → Sửu
@pytest.mark.parametrize(
    ("year_branch", "expected"),
    [(TY, TI), (NGO, TI), (MAO, TI), (DAU, TI), (DAN, DAU), (THAN, DAU), (TI, DAU), (HOI, DAU),
     (THIN, SUU), (TUAT, SUU), (SUU, SUU), (MUI, SUU)],
)
def test_p3_pha_toai(year_branch, expected):
    assert timPhaToai(year_branch) == expected


# P4: Thiên Giải khởi Thân là tháng Giêng, đếm thuận theo tháng (không nhảy cung)
@pytest.mark.parametrize(("lunar_month", "expected"), [(1, THAN), (2, DAU), (8, MAO), (12, MUI)])
def test_p4_thien_giai(lunar_month, expected):
    # duongLich=False: truyền thẳng ngày/tháng âm
    db = lapDiaBan(diaBan, 15, lunar_month, 2026, 1, 1, False, 7)
    assert palace_of(db, "Thiên giải") == [expected]


# P10: không còn so sánh int bằng "is"
def test_p10_no_is_with_int_literal():
    pkg = Path(lasotuvi.__file__).parent
    with warnings.catch_warnings():
        warnings.simplefilter("error", SyntaxWarning)
        for f in pkg.glob("*.py"):
            compile(f.read_text("utf-8"), str(f), "exec")


# P11: vòng Tràng Sinh — sau Tuyệt là Thai rồi Dưỡng (lasotuvi gốc đảo Thai/Dưỡng)
def test_p11_thai_duong():
    # 21/8 âm năm Bính Ngọ, giờ Sửu, nam: Hỏa Lục Cục, Dương Nam → Tràng Sinh ở Dần, đi thuận
    db = lapDiaBan(diaBan, 21, 8, 2026, 2, 1, False, 7)
    assert palace_of(db, "Tràng sinh") == [DAN]
    assert palace_of(db, "Tuyệt") == [HOI]
    assert palace_of(db, "Thai") == [TY]
    assert palace_of(db, "Dưỡng") == [SUU]


# P12: Sao là object dùng chung; an đắc tính không được rò từ lá số này sang lá số khác
def test_p12_brightness_no_leak_between_charts():
    def dieu(db):
        return [(c.cungSo, s["saoDacTinh"]) for c in db.thapNhiCung[1:] for s in c.cungSao if s["saoTen"] == "Thiên riêu"]

    # 13/3 âm Giáp Tuất giờ Thân nam: Thiên Riêu ở Mão (Đ)
    lapDiaBan(diaBan, 13, 3, 1994, 9, 1, False, 7)
    # 21/8 âm Bính Ngọ giờ Sửu nam: Thiên Riêu ở Thân — bảng gốc để trống
    assert dieu(lapDiaBan(diaBan, 21, 8, 2026, 2, 1, False, 7)) == [(THAN, None)]


# P13: cung khởi Hỏa/Linh — Tị Dậu Sửu: Hỏa khởi Mão, Linh khởi Tuất (gốc đảo hai sao)
def test_p13_hoa_linh_start_ti_dau_suu():
    from lasotuvi.AmDuong import timHoaLinh

    # Ất Sửu (âm), nữ, giờ Tị (gio=6): Hỏa khởi Mão đi thuận → Thân; Linh khởi Tuất đi nghịch → Tỵ
    assert timHoaLinh(SUU, 6, -1, -1) == [THAN, TI]


# P14: Khôi/Việt theo câu phú Việt Nam: Giáp Mậu Sửu/Mùi · Ất Kỷ Tý/Thân · Bính Đinh Hợi/Dậu
# · Nhâm Quý Mão/Tỵ · Canh Tân phùng Mã Hổ: Khôi Ngọ, Việt Dần (docs/decisions/006, 007)
@pytest.mark.parametrize(
    ("stem_no", "khoi"),
    [(1, SUU), (2, TY), (3, HOI), (4, HOI), (5, SUU), (6, TY), (7, NGO), (8, NGO), (9, MAO), (10, MAO)],
)
def test_p14_thien_khoi_position(stem_no, khoi):
    from lasotuvi.AmDuong import timThienKhoi

    assert timThienKhoi(stem_no) == khoi


# P15: Lưu Hà — Đinh ở Thân, Canh ở Thìn (gốc đảo)
@pytest.mark.parametrize(("stem_no", "luu_ha"), [(4, THAN), (7, THIN), (1, DAU), (10, DAN)])
def test_p15_luu_ha_position(stem_no, luu_ha):
    from lasotuvi.AmDuong import timLuuTru

    assert timLuuTru(stem_no)[0] == luu_ha


# P16: Tứ Hóa — Canh: Khoa Thái Âm, Kỵ Thiên Đồng; Nhâm: Khoa Tả Phù
def test_p16_transformations_canh_nham():
    canh = lapDiaBan(diaBan, 1, 2, 1930, 3, 1, False, 7)  # năm Canh Ngọ
    assert palace_of(canh, "Hóa khoa") == palace_of(canh, "Thái âm")
    assert palace_of(canh, "Hóa kỵ") == palace_of(canh, "Thiên đồng")
    nham = lapDiaBan(diaBan, 13, 8, 1992, 5, 1, False, 7)  # năm Nhâm Thân
    assert palace_of(nham, "Hóa khoa") == palace_of(nham, "Tả phù")


# P17: Văn Xương / Văn Khúc — Mão hãm, Thìn đắc (bảng gốc đảo hai ô này)
@pytest.mark.parametrize("star_id", [57, 58])
def test_p17_brightness_xuong_khuc(star_id):
    from lasotuvi.DiaBan import dacTinhSao
    from lasotuvi.Sao import Sao

    def bri(palace_no):
        s = Sao(star_id, "x", "K")
        dacTinhSao(palace_no, s)
        return s.saoDacTinh

    assert (bri(MAO), bri(THIN)) == ("H", "Đ")


# Cô Thần / Quả Tú: bảng truyền thống, kể cả năm Thìn (bỏ P18 — docs/decisions/007)
def test_co_than_qua_tu_thin_year_traditional_table():
    thin = lapDiaBan(diaBan, 10, 3, 2012, 8, 1, False, 7)  # năm Nhâm Thìn
    assert palace_of(thin, "Cô thần") == [TI]
    assert palace_of(thin, "Quả tú") == [SUU]
