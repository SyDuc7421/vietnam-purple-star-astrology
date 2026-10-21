"""Bảng sao: saoID của lasotuvi → canonical id (SPEC §1.3), override tốt/xấu."""

# saoID lasotuvi → id ASCII. Vòng Tràng Sinh (39–50) không phải sao trên ô cung, xuất ở palace.trang_sinh.
STAR_ID: dict[int, str] = {
    # chính tinh
    1: "tu_vi", 2: "liem_trinh", 3: "thien_dong", 4: "vu_khuc", 5: "thai_duong", 6: "thien_co",
    7: "thien_phu", 8: "thai_am", 9: "tham_lang", 10: "cu_mon", 11: "thien_tuong", 12: "thien_luong",
    13: "that_sat", 14: "pha_quan",
    # vòng Thái Tuế
    15: "thai_tue", 16: "thieu_duong", 17: "tang_mon", 18: "thieu_am", 19: "quan_phu", 20: "tu_phu",
    21: "tue_pha", 22: "long_duc", 23: "bach_ho", 24: "phuc_duc", 25: "dieu_khach", 26: "truc_phu",
    # vòng Lộc Tồn – Bác Sĩ (P6: Quan Phủ của vòng Bác Sĩ ≠ Quan Phù của vòng Thái Tuế)
    27: "loc_ton", 109: "bac_sy", 28: "luc_si", 29: "thanh_long", 30: "tieu_hao", 31: "tuong_quan",
    32: "tau_thu", 33: "phi_liem", 34: "hy_than", 35: "benh_phu", 36: "dai_hao", 37: "phuc_binh",
    38: "quan_phu_bs",
    # lục sát, văn tinh, phụ tinh khác
    51: "da_la", 52: "kinh_duong", 53: "dia_khong", 54: "dia_kiep", 55: "linh_tinh", 56: "hoa_tinh",
    57: "van_xuong", 58: "van_khuc", 59: "thien_khoi", 60: "thien_viet", 61: "ta_phu", 62: "huu_bat",
    63: "long_tri", 64: "phuong_cac", 65: "tam_thai", 66: "bat_toa", 67: "an_quang", 68: "thien_quy",
    69: "thien_khoc", 70: "thien_hu", 71: "thien_duc", 72: "nguyet_duc", 73: "thien_hinh",
    74: "thien_dieu", 75: "thien_y", 76: "quoc_an", 77: "duong_phu", 78: "dao_hoa", 79: "hong_loan",
    80: "thien_hy", 81: "thien_giai", 82: "dia_giai", 83: "giai_than", 84: "thai_phu", 85: "phong_cao",
    86: "thien_tai", 87: "thien_tho", 88: "thien_thuong", 89: "thien_su", 90: "thien_la", 91: "dia_vong",
    92: "hoa_khoa", 93: "hoa_quyen", 94: "hoa_loc", 95: "hoa_ky", 96: "co_than", 97: "qua_tu",
    98: "thien_ma", 99: "pha_toai", 100: "thien_quan", 101: "thien_phuc", 102: "luu_ha",
    103: "thien_tru", 104: "kiep_sat", 105: "hoa_cai",
    # "Lưu Niên Văn Tinh" là sao gốc an theo can năm sinh (hiển thị "LN Văn Tinh")
    106: "luu_nien_van_tinh",
    107: "dau_quan", 108: "thien_khong",
}

TRANG_SINH_ID: dict[int, str] = {
    39: "truong_sinh", 40: "moc_duc", 41: "quan_doi", 42: "lam_quan", 43: "de_vuong", 44: "suy",
    45: "benh", 46: "tu", 47: "mo", 48: "tuyet", 49: "thai", 50: "duong",
}

CHINH_TINH = {STAR_ID[i] for i in range(1, 15)}

ELEMENT = {"K": "kim", "M": "moc", "T": "thuy", "H": "hoa", "O": "tho"}

# saoLoai < 10 tốt, > 10 xấu (SPEC §5.4). Override theo lá số tham chiếu.
POLARITY_OVERRIDE = {
    "tuong_quan": "xau",
    "phi_liem": "xau",
    "dau_quan": "xau",
    "hoa_cai": "tot",
}

# Tứ Hóa theo can năm (giữ bảng lasotuvi — "10 câu của cụ Thiên Lương"): (Lộc, Quyền, Khoa, Kỵ)
TU_HOA: dict[int, tuple[str, str, str, str]] = {
    1: ("liem_trinh", "pha_quan", "vu_khuc", "thai_duong"),
    2: ("thien_co", "thien_luong", "tu_vi", "thai_am"),
    3: ("thien_dong", "thien_co", "van_xuong", "liem_trinh"),
    4: ("thai_am", "thien_dong", "thien_co", "cu_mon"),
    5: ("tham_lang", "thai_am", "huu_bat", "thien_co"),
    6: ("vu_khuc", "tham_lang", "thien_luong", "van_khuc"),
    7: ("thai_duong", "vu_khuc", "thien_dong", "thai_am"),
    8: ("cu_mon", "thai_duong", "van_khuc", "van_xuong"),
    9: ("thien_luong", "tu_vi", "thien_phu", "vu_khuc"),
    10: ("pha_quan", "cu_mon", "thai_am", "tham_lang"),
}

# P9: đắc tính bổ sung cho sao mà bảng lasotuvi để trống: id → {cung: M|V|D|B|H}.
# Chỉ điền các ô thấy được trên lá số tham chiếu (tests/golden), chưa đủ bảng —
# xem docs/decisions/002-dac-tinh-bo-sung.md.
BRIGHTNESS_EXTRA: dict[str, dict[str, str]] = {
    "thien_phu": {"dan": "M"},
    "loc_ton": {"dan": "M", "ti": "D"},
    "tang_mon": {"than": "D", "ty": "H"},
    "bach_ho": {"dan": "D", "ngo": "H"},
    "hoa_loc": {"ngo": "H", "dau": "H"},
    "hoa_quyen": {"ty": "H", "suu": "D"},
    "hoa_khoa": {"tuat": "V", "dau": "H"},
}

# Sao chỉ có đắc/hãm: ngoài các ô "Đ" trong bảng lasotuvi thì là hãm. Suy ra từ lá số
# tham chiếu (mỗi sao có ≥ 1 ô hãm quan sát được, chưa có ô trống nào). Thiên Hình
# KHÔNG theo quy tắc này (tham chiếu để trống ở Thìn, Hợi).
HAM_NGOAI_DAC = {"hoa_ky", "dai_hao", "tieu_hao", "thien_khoc", "thien_hu", "thien_dieu", "thien_ma"}
