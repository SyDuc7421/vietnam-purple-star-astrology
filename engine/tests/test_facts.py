from datetime import date

from tuvi_engine.chart import build_chart
from tuvi_engine.facts import build_facts
from tuvi_engine.normalize import ChartInput

# Golden 1994-04-23 giờ Thân nam, năm xem 2026: Mệnh Thân (Thất Sát), Thân cư Quan Lộc (Tý)
CHART = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
FACTS = {f["id"]: f for f in build_facts(CHART)["facts"]}


def test_id_on_dinh_va_duy_nhat():
    ids = [f["id"] for f in build_facts(CHART)["facts"]]
    assert len(ids) == len(set(ids))
    assert ids == [f["id"] for f in build_facts(CHART)["facts"]]


def test_star_in_palace():
    f = FACTS["f.menh.that_sat"]
    assert f["type"] == "star_in_palace"
    assert (f["palace"], f["branch"], f["brightness"], f["kind"]) == ("menh", "than", "M", "chinh")
    # sao lưu niên có id riêng
    assert FACTS["f.menh.thien_ma.luu"]["luu"] is True


def test_tam_phuong():
    f = FACTS["f.menh.tam_phuong"]
    assert [p["palace"] for p in f["tam_hop"]] == ["quan_loc", "tai_bach"]
    assert f["xung"]["palace"] == "thien_di"
    assert {"that_sat", "pha_quan", "tham_lang", "tu_vi", "thien_phu"} <= set(f["stars"])


def test_tu_hoa():
    f = FACTS["f.tu_hoa.ky"]
    assert (f["host_star"], f["palace"]) == ("thai_duong", "dien_trach")
    assert FACTS["f.tu_hoa.loc"]["host_star"] == "liem_trinh"


def test_sat_tinh_hoi():
    # tam phương Thân–Tý–Thìn–Dần không có lục sát
    assert FACTS["f.menh.sat_hoi"]["stars"] == []
    # Huynh Đệ (Mùi): Địa Kiếp, Linh Tinh tại cung
    assert {s["star"] for s in FACTS["f.huynh_de.sat_hoi"]["stars"]} >= {"dia_kiep", "linh_tinh"}


def test_giap_cung():
    # Tài Bạch (Thìn) giáp Mão (Kình Dương) và Tỵ — không có cặp đủ hai sao
    f = FACTS["f.tai_bach.giap"]
    assert {f["left"]["branch"], f["right"]["branch"]} == {"mao", "ti"}
    # Nô Bộc (Sửu) giáp Tý và Dần: Dần có Văn Xương, Tý có Văn Khúc → Xương Khúc giáp
    assert "xuong_khuc" in FACTS["f.no_boc.giap"]["pairs"]


def test_tuan_triet():
    assert FACTS["f.menh.tuan"]["type"] == "tuan_triet"
    assert "f.menh.triet" in FACTS
    assert "f.quan_loc.tuan" not in FACTS


def test_vcd_chi_khi_vo_chinh_dieu():
    assert not any(f["type"] == "vcd" for f in FACTS.values())


def test_han_dai_han_tieu_han():
    dh = FACTS["f.han.dai_han_hien_tai"]
    assert (dh["age"], dh["palace"], dh["range"]) == (33, "phuc_duc", [24, 33])
    th = FACTS["f.han.tieu_han"]
    assert (th["palace"], th["year_branch"]) == ("quan_loc", "ngo")


def test_than_cu():
    assert (FACTS["f.than_cu"]["palace"], FACTS["f.than_cu"]["branch"]) == ("quan_loc", "ty")


def test_group_phu_tinh():
    from tuvi_engine.facts import STAR_GROUP
    from tuvi_engine.stars import STAR_ID

    assert set(STAR_GROUP) <= set(STAR_ID.values())
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    by_id = {f["id"]: f for f in build_facts(chart)["facts"]}
    assert by_id["f.menh.that_sat"]["group"] == "chinh"
    assert by_id["f.menh.huu_bat"]["group"] == "luc_cat"
    assert by_id["f.menh.thien_ma"]["group"] == "loc_ma"


def test_phu_tinh_quanh_cung():
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    f = next(f for f in build_facts(chart)["facts"] if f["id"] == "f.menh.phu_tinh")
    assert [c["star"] for c in f["chinh"]] == ["that_sat"] and f["chinh"][0]["brightness"] == "M"
    assert "huu_bat" in f["dong_cung"]["luc_cat"] and "thien_ma" in f["dong_cung"]["loc_ma"]
    assert "loc_ton" in f["xung_chieu"]["loc_ma"]
    assert "khac" not in f["xung_chieu"] and "khac" not in f["tam_hop"]
