"""[2] chart: input → Chart JSON canonical (SPEC §5.4) dựa trên fork lasotuvi.

Phần sửa trong lasotuvi (P3, P4, P10, P11) nằm ở src/lasotuvi, đánh dấu "PATCH Pn".
Phần tính thêm ở đây: thiên bàn (P1, P2, P5), can cung, sao lưu niên (P8), đắc tính bổ sung (P9).
"""

from datetime import date

from lasotuvi.AmDuong import (
    canChiNgay,
    dichCung,
    ngayThangNamCanChi,
    nguHanh,
    nguHanhNapAm,
    thienCan,
    timCuc,
    timThienMa,
)
import lasotuvi.Sao as lasotuvi_sao
from lasotuvi.App import lapDiaBan
from lasotuvi.DiaBan import diaBan
from lasotuvi.Lich_HND import jdFromDate

from tuvi_engine import ENGINE_VERSION
from tuvi_engine.normalize import ChartInput, normalize
from tuvi_engine.stars import (
    BRIGHTNESS_BOOK,
    BRIGHTNESS_EXTRA,
    HAM_NGOAI_DAC,
    CHINH_TINH,
    element_of,
    POLARITY_OVERRIDE,
    STAR_ID,
    TRANG_SINH_ID,
    TU_HOA,
)
from tuvi_engine.text import slug

BRANCHES = ["ty", "suu", "dan", "mao", "thin", "ti", "ngo", "mui", "than", "dau", "tuat", "hoi"]
STEMS = ["giap", "at", "binh", "dinh", "mau", "ky", "canh", "tan", "nham", "quy"]
# Thứ tự 12 cung tính thuận từ Mệnh
PALACE_NAMES = ["menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc",
                "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de"]
CUC_ID = {1: "kim_tu_cuc", 2: "moc_tam_cuc", 3: "thuy_nhi_cuc", 4: "hoa_luc_cuc", 5: "tho_ngu_cuc"}
BRIGHTNESS = {"M": "M", "V": "V", "Đ": "D", "B": "B", "H": "H"}
# Tên nạp âm trong lasotuvi có vài chỗ sai chính tả → id chuẩn (docs/decisions/003-nap-am-va-thuat-ngu.md)
NAP_AM_FIX = {
    "giang_ha_thuy": "gian_ha_thuy",
    "truyen_trung_thuy": "tuyen_trung_thuy",
    "tong_ba_moc": "tung_bach_moc",
    "xoa_xuyen_kim": "thoa_xuyen_kim",
    "lo_ban_tho": "lo_bang_tho",
}

# P2: Mệnh chủ và Thân chủ đều an theo chi năm sinh (theo 2 lá số tham chiếu; SPEC ghi
# "Mệnh chủ theo chi cung Mệnh" — xem docs/decisions/001-menh-chu-than-chu.md)
MENH_CHU = ["tham_lang", "cu_mon", "loc_ton", "van_khuc", "liem_trinh", "vu_khuc",
            "pha_quan", "vu_khuc", "liem_trinh", "van_khuc", "loc_ton", "cu_mon"]
# Thân chủ năm Tý là Hỏa Tinh (cặp Tý–Ngọ); lasotuvi gốc ghi Linh Tinh
THAN_CHU = ["hoa_tinh", "thien_tuong", "thien_luong", "thien_dong", "van_xuong", "thien_co",
            "hoa_tinh", "thien_tuong", "thien_luong", "thien_dong", "van_xuong", "thien_co"]

# id → hành theo bảng lasotuvi (dùng cho sao lưu niên)
_ELEMENT_OF = {
    STAR_ID[o.saoID]: element_of(STAR_ID[o.saoID], o.saoNguHanh)
    for o in vars(lasotuvi_sao).values()
    if isinstance(o, lasotuvi_sao.Sao) and o.saoID in STAR_ID
}


def _branch(n: int) -> str:
    return BRANCHES[n - 1]


def _stem(n: int) -> str:
    return STEMS[(n - 1) % 10]


def _polarity(sid: str, sao_loai: int) -> str | None:
    if sid in CHINH_TINH:
        return None
    return POLARITY_OVERRIDE.get(sid, "tot" if sao_loai < 10 else "xau")


def _palace_stem(can_nam: int, cung: int) -> str:
    # Can cung Dần theo can năm (Giáp Kỷ → Bính Dần, …), rồi đếm thuận
    can_dan = (can_nam * 2 + 1) % 10 or 10
    return _stem(can_dan + (cung - 3) % 12)


def _luu_positions(view_year: int) -> dict[str, int]:
    can = (view_year + 6) % 10 + 1
    chi = (view_year + 8) % 12 + 1
    loc_ton = thienCan[can]["vitriDiaBan"]
    return {
        "thai_tue": chi,
        "tang_mon": dichCung(chi, 2),
        "bach_ho": dichCung(chi, 8),
        "thien_khoc": dichCung(7, -chi + 1),
        "thien_hu": dichCung(7, chi - 1),
        "loc_ton": loc_ton,
        "kinh_duong": dichCung(loc_ton, 1),
        "da_la": dichCung(loc_ton, -1),
        "thien_ma": timThienMa(chi),
    }


def _ban_menh(chi_nam: int, can_nam: int) -> str:
    sid = slug(nguHanhNapAm(chi_nam, can_nam, True))
    return NAP_AM_FIX.get(sid, sid)


def build_chart(inp: ChartInput) -> dict:
    n = normalize(inp)
    view_year = inp.view_year or date.today().year
    gio = inp.hour + 1  # lasotuvi: 1 = Tý
    gioi_tinh = 1 if inp.gender == "male" else -1

    # Truyền thẳng ngày âm đã đổi theo múi giờ lịch sử (duongLich=False)
    db = lapDiaBan(diaBan, n.lunar_d, n.lunar_m, n.lunar_y, gio, gioi_tinh, False, n.tz)

    can_thang, can_nam, chi_nam = ngayThangNamCanChi(n.lunar_d, n.lunar_m, n.lunar_y, False, n.tz)
    can_ngay, chi_ngay = canChiNgay(n.solar.day, n.solar.month, n.solar.year, True, n.tz)
    can_gio = ((jdFromDate(n.solar.day, n.solar.month, n.solar.year) - 1) * 2 % 10 + gio) % 10 or 10
    # P1: chi tháng — tháng Giêng là Dần
    chi_thang = dichCung(3, n.lunar_m - 1)

    am_duong_nam = thienCan[can_nam]["amDuong"]
    am_duong_menh = 1 if db.cungMenh % 2 == 1 else -1
    cuc = nguHanh(timCuc(db.cungMenh, can_nam))
    hoa_of = dict(zip(("hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky"), TU_HOA[can_nam]))

    palaces = []
    tuan, triet = [], []
    for cung in range(1, 13):
        cell = db.thapNhiCung[cung]
        b = _branch(cung)
        if getattr(cell, "tuanTrung", False):
            tuan.append(b)
        if getattr(cell, "trietLo", False):
            triet.append(b)

        stars, trang_sinh = [], None
        for s in cell.cungSao:
            if s["saoID"] in TRANG_SINH_ID:
                trang_sinh = TRANG_SINH_ID[s["saoID"]]
                continue
            sid = STAR_ID[s["saoID"]]
            star = {
                "id": sid,
                "kind": "chinh" if sid in CHINH_TINH else "phu",
                "element": element_of(sid, s["saoNguHanh"]),
                "polarity": _polarity(sid, s["saoLoai"]),
            }
            brightness = (
                BRIGHTNESS_BOOK.get(sid, {}).get(b)
                or BRIGHTNESS.get(s["saoDacTinh"])
                or BRIGHTNESS_EXTRA.get(sid, {}).get(b)
                or ("H" if sid in HAM_NGOAI_DAC else None)
            )
            if brightness:
                star["brightness"] = brightness
            if sid in hoa_of:
                star["hoa_of"] = hoa_of[sid]
            stars.append(star)

        palaces.append(
            {
                "branch": b,
                "stem": _palace_stem(can_nam, cung),
                "name": PALACE_NAMES[(cung - db.cungMenh) % 12],
                "is_than": cell.cungThan,
                "dai_han": cell.cungDaiHan,
                "tieu_han": slug(cell.cungTieuHan),
                "trang_sinh": trang_sinh,
                "stars": stars,
            }
        )

    # P8: sao lưu niên của năm xem
    for sid, cung in _luu_positions(view_year).items():
        palaces[cung - 1]["stars"].append(
            {
                "id": sid,
                "kind": "phu",
                "element": _ELEMENT_OF[sid],
                "polarity": "tot" if sid in ("loc_ton", "thien_ma") else "xau",
                "luu": True,
            }
        )

    return {
        "meta": {
            "engine_version": ENGINE_VERSION,
            "input": {
                "dob": inp.dob.isoformat(),
                "hour": inp.hour,
                "gender": inp.gender,
                "region": inp.region,
                "ty_muon": inp.ty_muon,
                "view_year": view_year,
            },
            "normalized": {"solar": n.solar.isoformat(), "tz": n.tz},
        },
        "thien_ban": {
            "solar": inp.dob.isoformat(),
            "lunar": {"y": n.lunar_y, "m": n.lunar_m, "d": n.lunar_d, "leap": n.leap},
            "can_chi": {
                "year": f"{_stem(can_nam)}_{_branch(chi_nam)}",
                "month": f"{_stem(can_thang)}_{_branch(chi_thang)}",
                "day": f"{_stem(can_ngay)}_{_branch(chi_ngay)}",
                "hour": f"{_stem(can_gio)}_{_branch(gio)}",
            },
            "am_duong": f"{'duong' if am_duong_nam == 1 else 'am'}_{'nam' if gioi_tinh == 1 else 'nu'}",
            "ban_menh": _ban_menh(chi_nam, can_nam),
            "cuc": {"id": CUC_ID[cuc["id"]], "so": cuc["cuc"]},
            "menh_chu": MENH_CHU[chi_nam - 1],
            "than_chu": THAN_CHU[chi_nam - 1],
            "cung_menh": _branch(db.cungMenh),
            "cung_than": _branch(db.cungThan),
            # P5: thuận lý khi âm dương năm sinh trùng âm dương cung Mệnh
            "thuan_nghich": "thuan_ly" if am_duong_nam == am_duong_menh else "nghich_ly",
            "tuan": tuan,
            "triet": triet,
            "view_year": view_year,
        },
        "palaces": palaces,
    }
