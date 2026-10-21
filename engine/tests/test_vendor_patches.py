"""Patch trong fork lasotuvi (SPEC §5.3). Mỗi patch có test trước khi sửa."""

import warnings
from pathlib import Path

import lasotuvi
import pytest
from lasotuvi.AmDuong import timPhaToai
from lasotuvi.App import lapDiaBan
from lasotuvi.DiaBan import diaBan

TY, SUU, DAN, MAO, THIN, TI, NGO, MUI, THAN, DAU, TUAT, HOI = range(1, 13)


def cung_cua(db, ten_sao: str) -> list[int]:
    return [c.cungSo for c in db.thapNhiCung[1:] for s in c.cungSao if s["saoTen"] == ten_sao]


# P3: Phá Toái an theo chi năm — Tý Ngọ Mão Dậu → Tỵ; Dần Thân Tỵ Hợi → Dậu; Thìn Tuất Sửu Mùi → Sửu
@pytest.mark.parametrize(
    ("chi_nam", "expected"),
    [(TY, TI), (NGO, TI), (MAO, TI), (DAU, TI), (DAN, DAU), (THAN, DAU), (TI, DAU), (HOI, DAU),
     (THIN, SUU), (TUAT, SUU), (SUU, SUU), (MUI, SUU)],
)
def test_p3_pha_toai(chi_nam, expected):
    assert timPhaToai(chi_nam) == expected


# P4: Thiên Giải khởi Thân là tháng Giêng, đếm thuận theo tháng (không nhảy cung)
@pytest.mark.parametrize(("thang_am", "expected"), [(1, THAN), (2, DAU), (8, MAO), (12, MUI)])
def test_p4_thien_giai(thang_am, expected):
    # duongLich=False: truyền thẳng ngày/tháng âm
    db = lapDiaBan(diaBan, 15, thang_am, 2026, 1, 1, False, 7)
    assert cung_cua(db, "Thiên giải") == [expected]


# P10: không còn so sánh int bằng "is"
def test_p10_khong_dung_is_voi_int_literal():
    pkg = Path(lasotuvi.__file__).parent
    with warnings.catch_warnings():
        warnings.simplefilter("error", SyntaxWarning)
        for f in pkg.glob("*.py"):
            compile(f.read_text("utf-8"), str(f), "exec")


# P11: vòng Tràng Sinh — sau Tuyệt là Thai rồi Dưỡng (lasotuvi gốc đảo Thai/Dưỡng)
def test_p11_thai_duong():
    # 21/8 âm năm Bính Ngọ, giờ Sửu, nam: Hỏa Lục Cục, Dương Nam → Tràng Sinh ở Dần, đi thuận
    db = lapDiaBan(diaBan, 21, 8, 2026, 2, 1, False, 7)
    assert cung_cua(db, "Tràng sinh") == [DAN]
    assert cung_cua(db, "Tuyệt") == [HOI]
    assert cung_cua(db, "Thai") == [TY]
    assert cung_cua(db, "Dưỡng") == [SUU]


# P12: Sao là object dùng chung; an đắc tính không được rò từ lá số này sang lá số khác
def test_p12_dac_tinh_khong_ro_giua_cac_la_so():
    def dieu(db):
        return [(c.cungSo, s["saoDacTinh"]) for c in db.thapNhiCung[1:] for s in c.cungSao if s["saoTen"] == "Thiên riêu"]

    # 13/3 âm Giáp Tuất giờ Thân nam: Thiên Riêu ở Mão (Đ)
    lapDiaBan(diaBan, 13, 3, 1994, 9, 1, False, 7)
    # 21/8 âm Bính Ngọ giờ Sửu nam: Thiên Riêu ở Thân — bảng gốc để trống
    assert dieu(lapDiaBan(diaBan, 21, 8, 2026, 2, 1, False, 7)) == [(THAN, None)]


# P13: cung khởi Hỏa/Linh — Tị Dậu Sửu: Hỏa khởi Mão, Linh khởi Tuất (gốc đảo hai sao)
def test_p13_khoi_hoa_linh_ti_dau_suu():
    from lasotuvi.AmDuong import timHoaLinh

    # Ất Sửu (âm), nữ, giờ Tị (gio=6): Hỏa khởi Mão đi thuận → Thân; Linh khởi Tuất đi nghịch → Tỵ
    assert timHoaLinh(SUU, 6, -1, -1) == [THAN, TI]


# P14: Khôi/Việt theo tham chiếu: Giáp Mậu Sửu/Mùi · Ất Kỷ Tý/Thân · Bính Đinh Hợi/Dậu
# · Nhâm Quý Mão/Tỵ · Canh Tân Dần/Ngọ
@pytest.mark.parametrize(
    ("can", "khoi"),
    [(1, SUU), (2, TY), (3, HOI), (4, HOI), (5, SUU), (6, TY), (7, DAN), (8, DAN), (9, MAO), (10, MAO)],
)
def test_p14_thien_khoi(can, khoi):
    from lasotuvi.AmDuong import timThienKhoi

    assert timThienKhoi(can) == khoi


# P15: Lưu Hà — Đinh ở Thân, Canh ở Thìn (gốc đảo)
@pytest.mark.parametrize(("can", "luu_ha"), [(4, THAN), (7, THIN), (1, DAU), (10, DAN)])
def test_p15_luu_ha(can, luu_ha):
    from lasotuvi.AmDuong import timLuuTru

    assert timLuuTru(can)[0] == luu_ha


# P16: Tứ Hóa — Canh: Khoa Thái Âm, Kỵ Thiên Đồng; Nhâm: Khoa Tả Phù
def test_p16_tu_hoa_canh_nham():
    canh = lapDiaBan(diaBan, 1, 2, 1930, 3, 1, False, 7)  # năm Canh Ngọ
    assert cung_cua(canh, "Hóa khoa") == cung_cua(canh, "Thái âm")
    assert cung_cua(canh, "Hóa kỵ") == cung_cua(canh, "Thiên đồng")
    nham = lapDiaBan(diaBan, 13, 8, 1992, 5, 1, False, 7)  # năm Nhâm Thân
    assert cung_cua(nham, "Hóa khoa") == cung_cua(nham, "Tả phù")


# P17: Văn Xương / Văn Khúc — Mão hãm, Thìn đắc (bảng gốc đảo hai ô này)
@pytest.mark.parametrize("sao_id", [57, 58])
def test_p17_dac_tinh_xuong_khuc(sao_id):
    from lasotuvi.DiaBan import dacTinhSao
    from lasotuvi.Sao import Sao

    def bri(cung):
        s = Sao(sao_id, "x", "K")
        dacTinhSao(cung, s)
        return s.saoDacTinh

    assert (bri(MAO), bri(THIN)) == ("H", "Đ")


# P18: Cô Thần / Quả Tú năm Thìn theo nguồn tham chiếu: Cô Thìn, Quả Dần (bảng truyền thống Tị/Sửu)
def test_p18_co_than_qua_tu_nam_thin():
    thin = lapDiaBan(diaBan, 10, 3, 2012, 8, 1, False, 7)  # năm Nhâm Thìn
    assert cung_cua(thin, "Cô thần") == [THIN]
    assert cung_cua(thin, "Quả tú") == [DAN]
    mao = lapDiaBan(diaBan, 10, 3, 2011, 8, 1, False, 7)  # năm Tân Mão: giữ Tị/Sửu
    assert cung_cua(mao, "Cô thần") == [TI]
    assert cung_cua(mao, "Quả tú") == [SUU]
