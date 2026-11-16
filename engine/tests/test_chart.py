from datetime import date

from tuvi_engine.chart import BRANCHES, build_chart
from tuvi_engine.normalize import ChartInput


def chart(**kw):
    base = dict(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026)
    return build_chart(ChartInput(**{**base, **kw}))


def where(c, sid, flowing_mark=False):
    return sorted(p["branch"] for p in c["palaces"] for s in p["stars"] if s["id"] == sid and bool(s.get("flowing")) == flowing_mark)


def test_twelve_palace_structure():
    c = chart()
    assert [p["branch"] for p in c["palaces"]] == BRANCHES
    assert sorted(p["name"] for p in c["palaces"]) == sorted(
        ["menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc",
         "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de"]
    )
    menh = next(p for p in c["palaces"] if p["name"] == "menh")
    assert menh["branch"] == c["center"]["life_branch"]
    assert sum(p["is_body"] for p in c["palaces"]) == 1
    assert c["meta"]["engine_version"]


def test_p5_discordant_when_year_yin_yang_differs_life_palace():
    # Giáp (dương) năm, giờ Dậu → Mệnh ở Mùi (âm)
    c = chart(hour=9)
    assert c["center"]["life_branch"] == "mui"
    assert c["center"]["yin_yang_harmony"] == "discordant"


def test_p8_flowing_stars_by_view_year():
    c = chart(view_year=2027)  # Đinh Mùi
    assert where(c, "thai_tue", flowing_mark=True) == ["mui"]
    assert where(c, "loc_ton", flowing_mark=True) == ["ngo"]
    assert where(c, "kinh_duong", flowing_mark=True) == ["mui"]
    assert where(c, "da_la", flowing_mark=True) == ["ti"]
    assert where(c, "thien_ma", flowing_mark=True) == ["ti"]
    assert where(c, "tang_mon", flowing_mark=True) == ["dau"]
    assert where(c, "bach_ho", flowing_mark=True) == ["mao"]
    assert where(c, "thien_khoc", flowing_mark=True) == ["hoi"]
    assert where(c, "thien_hu", flowing_mark=True) == ["suu"]


def test_transformations_note_companion_star():
    c = chart()  # Giáp: Lộc Liêm Trinh, Quyền Phá Quân, Khoa Vũ Khúc, Kỵ Thái Dương
    transformation = {s["id"]: s["transforms"] for p in c["palaces"] for s in p["stars"] if "transforms" in s}
    assert transformation == {"hoa_loc": "liem_trinh", "hoa_quyen": "pha_quan", "hoa_khoa": "vu_khuc", "hoa_ky": "thai_duong"}
    # Hóa đi cùng cung với sao của nó
    for hid, host in transformation.items():
        assert where(c, hid) == where(c, host)


def test_late_rat_hour_changes_day_stem_branch():
    sớm = build_chart(ChartInput(dob=date(2026, 9, 30), hour=0, gender="male"))
    muộn = build_chart(ChartInput(dob=date(2026, 9, 30), hour=0, gender="male", late_rat_hour=True))
    next_day = build_chart(ChartInput(dob=date(2026, 10, 1), hour=0, gender="male"))
    assert muộn["center"]["stem_branch"]["day"] == next_day["center"]["stem_branch"]["day"]
    assert muộn["center"]["stem_branch"]["day"] != sớm["center"]["stem_branch"]["day"]
    assert muộn["center"]["solar"] == "2026-09-30"  # vẫn hiển thị ngày như giấy tờ


def test_no_personal_names():
    assert "name" not in chart()["meta"]["input"]


def test_nayin_ids_canonical():
    # Bính Tý (1996): Giản Hạ Thủy
    assert chart(dob=date(1996, 6, 1))["center"]["nayin"] == "gian_ha_thuy"
    # Giáp Thân / Ất Dậu: Tuyền Trung Thủy
    assert chart(dob=date(2004, 6, 1))["center"]["nayin"] == "tuyen_trung_thuy"


def test_body_ruler_ty_year_is_hoa_tinh():
    # Tý–Ngọ: Hỏa Tinh (lasotuvi gốc ghi Tý: Linh Tinh)
    assert chart(dob=date(1984, 6, 1))["center"]["body_ruler"] == "hoa_tinh"


def test_transformations_canh_nham_note_companion_star():
    def transformation(c):
        return {s["id"]: s["transforms"] for p in c["palaces"] for s in p["stars"] if "transforms" in s}

    assert transformation(chart(dob=date(1990, 6, 1)))["hoa_khoa"] == "thai_am"
    assert transformation(chart(dob=date(1990, 6, 1)))["hoa_ky"] == "thien_dong"
    assert transformation(chart(dob=date(1992, 9, 9)))["hoa_khoa"] == "ta_phu"


def test_e1_element_per_majority_sources():
    # docs/decisions/006 E1: 6 sao theo đa số nguồn khác lasotuvi
    from tuvi_engine.chart import _ELEMENT_OF
    expected = {"bat_toa": "moc", "huu_bat": "thuy", "tam_thai": "thuy", "thien_khong": "hoa",
                "thien_phuc": "tho", "truc_phu": "hoa",
                # giữ lasotuvi
                "dia_vong": "tho", "thien_la": "tho", "thien_khoc": "thuy", "hoa_khoa": "thuy", "hoa_quyen": "thuy"}
    assert {k: _ELEMENT_OF[k] for k in expected} == expected
    c = chart()
    for p in c["palaces"]:
        for s in p["stars"]:
            if s["id"] in expected:
                assert s["element"] == expected[s["id"]], s


def test_brightness_per_book():
    # docs/decisions/008: các ô trong BRIGHTNESS_BOOK đè bảng lasotuvi
    from tuvi_engine.stars import BRIGHTNESS_BOOK

    want = {(sid, b): v for sid, cells in BRIGHTNESS_BOOK.items() for b, v in cells.items()}
    seen = {}
    for month in range(1, 13):
        for hour in range(12):
            chart = build_chart(ChartInput(dob=date(1990, month, 15), hour=hour, gender="male", view_year=2026))
            for p in chart["palaces"]:
                for s in p["stars"]:
                    if (s["id"], p["branch"]) in want and not s.get("flowing"):
                        seen[(s["id"], p["branch"])] = s["brightness"]
    assert seen == want
