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
import lasotuvi.Sao as lasotuvi_stars
from lasotuvi.App import lapDiaBan
from lasotuvi.DiaBan import diaBan
from lasotuvi.Lich_HND import jdFromDate

from tuvi_engine import ENGINE_VERSION
from tuvi_engine.normalize import ChartInput, normalize
from tuvi_engine.stars import (
    BRIGHTNESS_BOOK,
    BRIGHTNESS_EXTRA,
    HAM_FALLBACK,
    MAIN_STARS,
    element_of,
    POLARITY_OVERRIDE,
    STAR_ID,
    LIFE_STAGE_ID,
    TRANSFORMATION_BY_STEM,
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
NAYIN_FIX = {
    "giang_ha_thuy": "gian_ha_thuy",
    "truyen_trung_thuy": "tuyen_trung_thuy",
    "tong_ba_moc": "tung_bach_moc",
    "xoa_xuyen_kim": "thoa_xuyen_kim",
    "lo_ban_tho": "lo_bang_tho",
}

# P2: Mệnh chủ và Thân chủ đều an theo chi năm sinh (theo 2 lá số tham chiếu; SPEC ghi
# "Mệnh chủ theo chi cung Mệnh" — xem docs/decisions/001-menh-chu-than-chu.md)
LIFE_RULER = ["tham_lang", "cu_mon", "loc_ton", "van_khuc", "liem_trinh", "vu_khuc",
            "pha_quan", "vu_khuc", "liem_trinh", "van_khuc", "loc_ton", "cu_mon"]
# Thân chủ năm Tý là Hỏa Tinh (cặp Tý–Ngọ); lasotuvi gốc ghi Linh Tinh
BODY_RULER = ["hoa_tinh", "thien_tuong", "thien_luong", "thien_dong", "van_xuong", "thien_co",
            "hoa_tinh", "thien_tuong", "thien_luong", "thien_dong", "van_xuong", "thien_co"]

# id → hành theo bảng lasotuvi (dùng cho sao lưu niên)
_ELEMENT_OF = {
    STAR_ID[o.saoID]: element_of(STAR_ID[o.saoID], o.saoNguHanh)
    for o in vars(lasotuvi_stars).values()
    if isinstance(o, lasotuvi_stars.Sao) and o.saoID in STAR_ID
}


def _branch(n: int) -> str:
    return BRANCHES[n - 1]


def _stem(n: int) -> str:
    return STEMS[(n - 1) % 10]


def _polarity(sid: str, star_kind: int) -> str | None:
    if sid in MAIN_STARS:
        return None
    return POLARITY_OVERRIDE.get(sid, "good" if star_kind < 10 else "bad")


def _palace_stem(year_stem: int, palace_no: int) -> str:
    # Can cung Dần theo can năm (Giáp Kỷ → Bính Dần, …), rồi đếm thuận
    dan_stem = (year_stem * 2 + 1) % 10 or 10
    return _stem(dan_stem + (palace_no - 3) % 12)


def _flowing_positions(view_year: int) -> dict[str, int]:
    stem_no = (view_year + 6) % 10 + 1
    branch_no = (view_year + 8) % 12 + 1
    loc_ton = thienCan[stem_no]["vitriDiaBan"]
    return {
        "thai_tue": branch_no,
        "tang_mon": dichCung(branch_no, 2),
        "bach_ho": dichCung(branch_no, 8),
        "thien_khoc": dichCung(7, -branch_no + 1),
        "thien_hu": dichCung(7, branch_no - 1),
        "loc_ton": loc_ton,
        "kinh_duong": dichCung(loc_ton, 1),
        "da_la": dichCung(loc_ton, -1),
        "thien_ma": timThienMa(branch_no),
    }


def _nayin(year_branch: int, year_stem: int) -> str:
    sid = slug(nguHanhNapAm(year_branch, year_stem, True))
    return NAYIN_FIX.get(sid, sid)


def build_chart(inp: ChartInput) -> dict:
    n = normalize(inp)
    view_year = inp.view_year or date.today().year
    hour_no = inp.hour + 1  # lasotuvi: 1 = Tý
    gender_sign = 1 if inp.gender == "male" else -1

    # Truyền thẳng ngày âm đã đổi theo múi giờ lịch sử (duongLich=False)
    db = lapDiaBan(diaBan, n.lunar_d, n.lunar_m, n.lunar_y, hour_no, gender_sign, False, n.tz)

    month_stem, year_stem, year_branch = ngayThangNamCanChi(n.lunar_d, n.lunar_m, n.lunar_y, False, n.tz)
    day_stem, day_branch = canChiNgay(n.solar.day, n.solar.month, n.solar.year, True, n.tz)
    hour_stem = ((jdFromDate(n.solar.day, n.solar.month, n.solar.year) - 1) * 2 % 10 + hour_no) % 10 or 10
    # P1: chi tháng — tháng Giêng là Dần
    month_branch = dichCung(3, n.lunar_m - 1)

    year_yin_yang = thienCan[year_stem]["amDuong"]
    life_yin_yang = 1 if db.cungMenh % 2 == 1 else -1
    cuc = nguHanh(timCuc(db.cungMenh, year_stem))
    transforms = dict(zip(("hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky"), TRANSFORMATION_BY_STEM[year_stem]))

    palaces = []
    tuan, triet = [], []
    for palace_no in range(1, 13):
        cell = db.thapNhiCung[palace_no]
        b = _branch(palace_no)
        if getattr(cell, "tuanTrung", False):
            tuan.append(b)
        if getattr(cell, "trietLo", False):
            triet.append(b)

        stars, life_stage = [], None
        for s in cell.cungSao:
            if s["saoID"] in LIFE_STAGE_ID:
                life_stage = LIFE_STAGE_ID[s["saoID"]]
                continue
            sid = STAR_ID[s["saoID"]]
            star = {
                "id": sid,
                "kind": "main" if sid in MAIN_STARS else "minor",
                "element": element_of(sid, s["saoNguHanh"]),
                "polarity": _polarity(sid, s["saoLoai"]),
            }
            brightness = (
                BRIGHTNESS_BOOK.get(sid, {}).get(b)
                or BRIGHTNESS.get(s["saoDacTinh"])
                or BRIGHTNESS_EXTRA.get(sid, {}).get(b)
                or ("H" if sid in HAM_FALLBACK else None)
            )
            if brightness:
                star["brightness"] = brightness
            if sid in transforms:
                star["transforms"] = transforms[sid]
            stars.append(star)

        palaces.append(
            {
                "branch": b,
                "stem": _palace_stem(year_stem, palace_no),
                "name": PALACE_NAMES[(palace_no - db.cungMenh) % 12],
                "is_body": cell.cungThan,
                "decade_start": cell.cungDaiHan,
                "minor_limit_branch": slug(cell.cungTieuHan),
                "life_stage": life_stage,
                "stars": stars,
            }
        )

    # P8: sao lưu niên của năm xem
    for sid, palace_no in _flowing_positions(view_year).items():
        palaces[palace_no - 1]["stars"].append(
            {
                "id": sid,
                "kind": "minor",
                "element": _ELEMENT_OF[sid],
                "polarity": "good" if sid in ("loc_ton", "thien_ma") else "bad",
                "flowing": True,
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
                "late_rat_hour": inp.late_rat_hour,
                "view_year": view_year,
            },
            "normalized": {"solar": n.solar.isoformat(), "tz": n.tz},
        },
        "center": {
            "solar": inp.dob.isoformat(),
            "lunar": {"y": n.lunar_y, "m": n.lunar_m, "d": n.lunar_d, "leap": n.leap},
            "stem_branch": {
                "year": f"{_stem(year_stem)}_{_branch(year_branch)}",
                "month": f"{_stem(month_stem)}_{_branch(month_branch)}",
                "day": f"{_stem(day_stem)}_{_branch(day_branch)}",
                "hour": f"{_stem(hour_stem)}_{_branch(hour_no)}",
            },
            "yin_yang": f"{'duong' if year_yin_yang == 1 else 'am'}_{'nam' if gender_sign == 1 else 'nu'}",
            "nayin": _nayin(year_branch, year_stem),
            "cuc": {"id": CUC_ID[cuc["id"]], "number": cuc["cuc"]},
            "life_ruler": LIFE_RULER[year_branch - 1],
            "body_ruler": BODY_RULER[year_branch - 1],
            "life_branch": _branch(db.cungMenh),
            "body_branch": _branch(db.cungThan),
            # P5: thuận lý khi âm dương năm sinh trùng âm dương cung Mệnh
            "yin_yang_harmony": "concordant" if year_yin_yang == life_yin_yang else "discordant",
            "tuan": tuan,
            "triet": triet,
            "view_year": view_year,
        },
        "palaces": palaces,
    }
