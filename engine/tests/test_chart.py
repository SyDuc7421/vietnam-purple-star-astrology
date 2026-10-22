from datetime import date

from tuvi_engine.chart import BRANCHES, build_chart
from tuvi_engine.normalize import ChartInput


def chart(**kw):
    base = dict(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026)
    return build_chart(ChartInput(**{**base, **kw}))


def where(c, sid, luu=False):
    return sorted(p["branch"] for p in c["palaces"] for s in p["stars"] if s["id"] == sid and bool(s.get("luu")) == luu)


def test_cau_truc_12_cung():
    c = chart()
    assert [p["branch"] for p in c["palaces"]] == BRANCHES
    assert sorted(p["name"] for p in c["palaces"]) == sorted(
        ["menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc",
         "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de"]
    )
    menh = next(p for p in c["palaces"] if p["name"] == "menh")
    assert menh["branch"] == c["thien_ban"]["cung_menh"]
    assert sum(p["is_than"] for p in c["palaces"]) == 1
    assert c["meta"]["engine_version"]


def test_p5_nghich_ly_khi_am_duong_nam_khac_cung_menh():
    # Giáp (dương) năm, giờ Dậu → Mệnh ở Mùi (âm)
    c = chart(hour=9)
    assert c["thien_ban"]["cung_menh"] == "mui"
    assert c["thien_ban"]["thuan_nghich"] == "nghich_ly"


def test_p8_sao_luu_theo_nam_xem():
    c = chart(view_year=2027)  # Đinh Mùi
    assert where(c, "thai_tue", luu=True) == ["mui"]
    assert where(c, "loc_ton", luu=True) == ["ngo"]
    assert where(c, "kinh_duong", luu=True) == ["mui"]
    assert where(c, "da_la", luu=True) == ["ti"]
    assert where(c, "thien_ma", luu=True) == ["ti"]
    assert where(c, "tang_mon", luu=True) == ["dau"]
    assert where(c, "bach_ho", luu=True) == ["mao"]
    assert where(c, "thien_khoc", luu=True) == ["hoi"]
    assert where(c, "thien_hu", luu=True) == ["suu"]


def test_tu_hoa_ghi_sao_di_kem():
    c = chart()  # Giáp: Lộc Liêm Trinh, Quyền Phá Quân, Khoa Vũ Khúc, Kỵ Thái Dương
    hoa = {s["id"]: s["hoa_of"] for p in c["palaces"] for s in p["stars"] if "hoa_of" in s}
    assert hoa == {"hoa_loc": "liem_trinh", "hoa_quyen": "pha_quan", "hoa_khoa": "vu_khuc", "hoa_ky": "thai_duong"}
    # Hóa đi cùng cung với sao của nó
    for hid, host in hoa.items():
        assert where(c, hid) == where(c, host)


def test_ty_muon_doi_can_chi_ngay():
    sớm = build_chart(ChartInput(dob=date(2026, 9, 30), hour=0, gender="male"))
    muộn = build_chart(ChartInput(dob=date(2026, 9, 30), hour=0, gender="male", ty_muon=True))
    ngay_sau = build_chart(ChartInput(dob=date(2026, 10, 1), hour=0, gender="male"))
    assert muộn["thien_ban"]["can_chi"]["day"] == ngay_sau["thien_ban"]["can_chi"]["day"]
    assert muộn["thien_ban"]["can_chi"]["day"] != sớm["thien_ban"]["can_chi"]["day"]
    assert muộn["thien_ban"]["solar"] == "2026-09-30"  # vẫn hiển thị ngày như giấy tờ


def test_khong_chua_ho_ten():
    assert "name" not in chart()["meta"]["input"]


def test_nap_am_id_chuan():
    # Bính Tý (1996): Giản Hạ Thủy
    assert chart(dob=date(1996, 6, 1))["thien_ban"]["ban_menh"] == "gian_ha_thuy"
    # Giáp Thân / Ất Dậu: Tuyền Trung Thủy
    assert chart(dob=date(2004, 6, 1))["thien_ban"]["ban_menh"] == "tuyen_trung_thuy"


def test_than_chu_nam_ty_la_hoa_tinh():
    # Tý–Ngọ: Hỏa Tinh (lasotuvi gốc ghi Tý: Linh Tinh)
    assert chart(dob=date(1984, 6, 1))["thien_ban"]["than_chu"] == "hoa_tinh"


def test_tu_hoa_canh_nham_ghi_sao_di_kem():
    def hoa(c):
        return {s["id"]: s["hoa_of"] for p in c["palaces"] for s in p["stars"] if "hoa_of" in s}

    assert hoa(chart(dob=date(1990, 6, 1)))["hoa_khoa"] == "thai_am"
    assert hoa(chart(dob=date(1990, 6, 1)))["hoa_ky"] == "thien_dong"
    assert hoa(chart(dob=date(1992, 9, 9)))["hoa_khoa"] == "ta_phu"


def test_e1_ngu_hanh_theo_da_so_nguon():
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


def test_dac_tinh_theo_sach():
    # docs/decisions/008: các ô trong BRIGHTNESS_BOOK đè bảng lasotuvi
    from tuvi_engine.stars import BRIGHTNESS_BOOK

    want = {(sid, b): v for sid, cells in BRIGHTNESS_BOOK.items() for b, v in cells.items()}
    seen = {}
    for month in range(1, 13):
        for hour in range(12):
            chart = build_chart(ChartInput(dob=date(1990, month, 15), hour=hour, gender="male", view_year=2026))
            for p in chart["palaces"]:
                for s in p["stars"]:
                    if (s["id"], p["branch"]) in want and not s.get("luu"):
                        seen[(s["id"], p["branch"])] = s["brightness"]
    assert seen == want
