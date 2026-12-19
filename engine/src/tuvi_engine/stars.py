STAR_ID: dict[int, str] = {
    1: "tu_vi", 2: "liem_trinh", 3: "thien_dong", 4: "vu_khuc", 5: "thai_duong", 6: "thien_co",
    7: "thien_phu", 8: "thai_am", 9: "tham_lang", 10: "cu_mon", 11: "thien_tuong", 12: "thien_luong",
    13: "that_sat", 14: "pha_quan",
    15: "thai_tue", 16: "thieu_duong", 17: "tang_mon", 18: "thieu_am", 19: "quan_phu", 20: "tu_phu",
    21: "tue_pha", 22: "long_duc", 23: "bach_ho", 24: "phuc_duc", 25: "dieu_khach", 26: "truc_phu",
    27: "loc_ton", 109: "bac_sy", 28: "luc_si", 29: "thanh_long", 30: "tieu_hao", 31: "tuong_quan",
    32: "tau_thu", 33: "phi_liem", 34: "hy_than", 35: "benh_phu", 36: "dai_hao", 37: "phuc_binh",
    38: "quan_phu_bs",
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
    106: "luu_nien_van_tinh",
    107: "dau_quan", 108: "thien_khong",
}

LIFE_STAGE_ID: dict[int, str] = {
    39: "truong_sinh", 40: "moc_duc", 41: "quan_doi", 42: "lam_quan", 43: "de_vuong", 44: "suy",
    45: "benh", 46: "tu", 47: "mo", 48: "tuyet", 49: "thai", 50: "duong",
}

MAIN_STARS = {STAR_ID[i] for i in range(1, 15)}

ELEMENT = {"K": "kim", "M": "moc", "T": "thuy", "H": "hoa", "O": "tho"}

ELEMENT_OVERRIDE = {
    "bat_toa": "moc", "huu_bat": "thuy", "tam_thai": "thuy",
    "thien_khong": "hoa", "thien_phuc": "tho", "truc_phu": "hoa",
}


def element_of(sid: str, nguhanh: str) -> str:
    return ELEMENT_OVERRIDE.get(sid, ELEMENT[nguhanh])

POLARITY_OVERRIDE = {
    "tuong_quan": "bad",
    "phi_liem": "bad",
    "dau_quan": "bad",
    "hoa_cai": "good",
}

TRANSFORMATION_BY_STEM: dict[int, tuple[str, str, str, str]] = {
    1: ("liem_trinh", "pha_quan", "vu_khuc", "thai_duong"),
    2: ("thien_co", "thien_luong", "tu_vi", "thai_am"),
    3: ("thien_dong", "thien_co", "van_xuong", "liem_trinh"),
    4: ("thai_am", "thien_dong", "thien_co", "cu_mon"),
    5: ("tham_lang", "thai_am", "huu_bat", "thien_co"),
    6: ("vu_khuc", "tham_lang", "thien_luong", "van_khuc"),
    7: ("thai_duong", "vu_khuc", "thai_am", "thien_dong"),
    8: ("cu_mon", "thai_duong", "van_khuc", "van_xuong"),
    9: ("thien_luong", "tu_vi", "ta_phu", "vu_khuc"),
    10: ("pha_quan", "cu_mon", "thai_am", "tham_lang"),
}

_TANG_HO = {b: ("D" if b in ("dan", "mao", "than", "dau") else "H") for b in
            ("ty", "suu", "dan", "mao", "thin", "ti", "ngo", "mui", "than", "dau", "tuat", "hoi")}
BRIGHTNESS_EXTRA: dict[str, dict[str, str]] = {
    "thien_phu": {"ty": "M", "suu": "B", "dan": "M", "mao": "B", "thin": "V", "ti": "D",
                  "ngo": "M", "mui": "D", "than": "M", "dau": "B", "tuat": "V", "hoi": "D"},
    "loc_ton": {"ty": "M", "dan": "M", "mao": "M", "ti": "D", "ngo": "M", "than": "B", "dau": "B", "hoi": "D"},
    "tang_mon": _TANG_HO,
    "bach_ho": _TANG_HO,
    "hoa_loc": {"ty": "H", "suu": "D", "dan": "V", "mao": "B", "thin": "V", "ti": "D",
                "ngo": "H", "mui": "B", "than": "D", "dau": "H", "tuat": "V", "hoi": "H"},
    "hoa_quyen": {"ty": "H", "suu": "D", "dan": "V", "mao": "V", "thin": "B", "ti": "B",
                  "ngo": "B", "mui": "V", "than": "H", "dau": "H", "tuat": "V", "hoi": "B"},
    "hoa_khoa": {"ty": "B", "suu": "D", "dan": "V", "mao": "V", "thin": "V", "ti": "D", "mui": "V",
                 "than": "D", "dau": "H", "tuat": "V", "hoi": "B"},
}

BRIGHTNESS_BOOK: dict[str, dict[str, str]] = {
    "tu_vi": {"ty": "V", "suu": "V", "mui": "V", "hoi": "V"},
    "thien_co": {"ty": "M", "ngo": "M", "thin": "B", "tuat": "B", "ti": "B", "hoi": "B",
                 "suu": "H", "mui": "H"},
    "vu_khuc": {"ti": "B", "hoi": "B"},
    "thien_dong": {"ti": "M", "hoi": "M"},
    "liem_trinh": {"thin": "B", "tuat": "B"},
    "thien_phu": {"suu": "M", "mui": "M", "mao": "V", "than": "B"},
    "thai_am": {"suu": "V"},
    "tham_lang": {"ty": "V", "ngo": "V"},
    "cu_mon": {"than": "M", "hoi": "V"},
    "thien_luong": {"suu": "V", "mui": "V"},
    "that_sat": {"mao": "V", "dau": "V", "thin": "M", "tuat": "M", "suu": "M", "mui": "M",
                 "ti": "B", "hoi": "B"},
    "pha_quan": {"thin": "V", "tuat": "V"},
    "hoa_ky": {"ty": "M", "hoi": "M", "dan": "V", "mao": "V", "than": "V", "dau": "V"},
    "hoa_loc": {"ty": "M", "ngo": "M", "mao": "M", "dau": "M"},
    "hoa_tinh": {"dan": "M", "ngo": "M", "tuat": "M", "dau": "B", "suu": "B"},
    "thien_hinh": {"dan": "M", "mao": "M", "dau": "M", "tuat": "M"},
}

HAM_FALLBACK = {"hoa_ky", "dai_hao", "tieu_hao", "thien_khoc", "thien_hu", "thien_dieu", "thien_ma"}
