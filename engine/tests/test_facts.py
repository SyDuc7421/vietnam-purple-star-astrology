from datetime import date

from tuvi_engine.chart import build_chart
from tuvi_engine.facts import build_facts
from tuvi_engine.normalize import ChartInput

# Golden 1994-04-23 giờ Thân nam, năm xem 2026: Mệnh Thân (Thất Sát), Thân cư Quan Lộc (Tý)
CHART = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
FACTS = {f["id"]: f for f in build_facts(CHART)["facts"]}


def test_ids_stable_and_unique():
    ids = [f["id"] for f in build_facts(CHART)["facts"]]
    assert len(ids) == len(set(ids))
    assert ids == [f["id"] for f in build_facts(CHART)["facts"]]


def test_star_in_palace():
    f = FACTS["f.menh.that_sat"]
    assert f["type"] == "star_in_palace"
    assert (f["palace"], f["branch"], f["brightness"], f["kind"]) == ("menh", "than", "M", "main")
    # sao lưu niên có id riêng
    assert FACTS["f.menh.thien_ma.luu"]["luu"] is True


def test_trine():
    f = FACTS["f.menh.tam_phuong"]
    assert [p["palace"] for p in f["tam_hop"]] == ["quan_loc", "tai_bach"]
    assert f["xung"]["palace"] == "thien_di"
    assert {"that_sat", "pha_quan", "tham_lang", "tu_vi", "thien_phu"} <= set(f["stars"])


def test_tu_hoa():
    f = FACTS["f.tu_hoa.ky"]
    assert (f["host_star"], f["palace"]) == ("thai_duong", "dien_trach")
    assert FACTS["f.tu_hoa.loc"]["host_star"] == "liem_trinh"


def test_malefic_convergence():
    # tam phương Thân–Tý–Thìn–Dần không có lục sát
    assert FACTS["f.menh.sat_hoi"]["stars"] == []
    # Huynh Đệ (Mùi): Địa Kiếp, Linh Tinh tại cung
    assert {s["star"] for s in FACTS["f.huynh_de.sat_hoi"]["stars"]} >= {"dia_kiep", "linh_tinh"}


def test_flanking():
    # Tài Bạch (Thìn) giáp Mão (Kình Dương) và Tỵ — không có cặp đủ hai sao
    f = FACTS["f.tai_bach.giap"]
    assert {f["left"]["branch"], f["right"]["branch"]} == {"mao", "ti"}
    # Nô Bộc (Sửu) giáp Tý và Dần: Dần có Văn Xương, Tý có Văn Khúc → Xương Khúc giáp
    assert "xuong_khuc" in FACTS["f.no_boc.giap"]["pairs"]


def test_voids():
    assert FACTS["f.menh.tuan"]["type"] == "tuan_triet"
    assert "f.menh.triet" in FACTS
    assert "f.quan_loc.tuan" not in FACTS


def test_no_main_star_only_when_empty_palace():
    assert not any(f["type"] == "vcd" for f in FACTS.values())


def test_period_decade_minor_limit():
    dh = FACTS["f.han.dai_han_hien_tai"]
    assert (dh["age"], dh["palace"], dh["range"]) == (33, "phuc_duc", [24, 33])
    th = FACTS["f.han.tieu_han"]
    assert (th["palace"], th["year_branch"]) == ("quan_loc", "ngo")


def test_period_compared_with_natal():
    # Lớp đối chiếu hạn với lá số gốc: tam phương của cung hạn, trùng Mệnh/Thân, Tuần Triệt, giai đoạn trong đại hạn
    dh = FACTS["f.han.dai_han_hien_tai"]
    assert [p["palace"] for p in dh["tam_hop"]] == ["thien_di", "phu_the"] and dh["xung"]["palace"] == "tai_bach"
    assert dh["trung"] == [] and dh["tuan_triet"] == [] and dh["giai_doan"] == "cuoi"  # 33 tuổi, hạn 24–33
    th = FACTS["f.han.tieu_han"]
    # Tiểu hạn ở Quan Lộc (Tý): Thân cư Quan Lộc; không nằm trong tam phương đại hạn (Phúc Đức ở Tuất)
    assert th["trung"] == ["than"] and th["trung_dai_han"] is None
    assert th["luu_thai_tue"]["branch"] == "ngo" and th["luu_thai_tue"]["palace"] == "phu_the"
    assert [p["palace"] for p in th["tam_hop"]] == ["tai_bach", "menh"] and th["xung"]["palace"] == "phu_the"


def test_period_coincides_decade():
    # 1994-04-23 giờ Thân nam, năm xem 2024 (Giáp Thìn): tiểu hạn ở cung có tiểu hạn Thìn
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2024))
    facts = {f["id"]: f for f in build_facts(chart)["facts"]}
    th, dh = facts["f.han.tieu_han"], facts["f.han.dai_han_hien_tai"]
    expected = "dong_cung" if th["branch"] == dh["branch"] else (
        "tam_phuong" if th["branch"] in {p["branch"] for p in (*dh["tam_hop"], dh["xung"])} else None)
    assert th["trung_dai_han"] == expected and dh["giai_doan"] == "cuoi"  # 31 tuổi: năm thứ 8 của hạn 24–33


def test_body_palace():
    assert (FACTS["f.than_cu"]["palace"], FACTS["f.than_cu"]["branch"]) == ("quan_loc", "ty")


def test_group_minor_stars():
    from tuvi_engine.facts import STAR_GROUP
    from tuvi_engine.stars import STAR_ID

    assert set(STAR_GROUP) <= set(STAR_ID.values())
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    by_id = {f["id"]: f for f in build_facts(chart)["facts"]}
    assert by_id["f.menh.that_sat"]["group"] == "chinh"
    assert by_id["f.menh.huu_bat"]["group"] == "luc_cat"
    assert by_id["f.menh.thien_ma"]["group"] == "loc_ma"


def test_minor_stars_around_palace():
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    f = next(f for f in build_facts(chart)["facts"] if f["id"] == "f.menh.phu_tinh")
    assert [c["star"] for c in f["chinh"]] == ["that_sat"] and f["chinh"][0]["brightness"] == "M"
    assert "huu_bat" in f["dong_cung"]["luc_cat"] and "thien_ma" in f["dong_cung"]["loc_ma"]
    assert "loc_ton" in f["xung_chieu"]["loc_ma"]
    assert "khac" not in f["xung_chieu"] and "khac" not in f["tam_hop"]


def test_yearly_transformation_by_view_year_stem():
    # 2026 Bính Ngọ: Lưu Hóa Lộc Thiên Đồng, Quyền Thiên Cơ, Khoa Văn Xương, Kỵ Liêm Trinh; cung = cung sao đó trên lá số gốc
    where = {s["id"]: p["name"] for p in CHART["palaces"] for s in p["stars"] if not s.get("flowing")}
    for hoa, star in (("loc", "thien_dong"), ("quyen", "thien_co"), ("khoa", "van_xuong"), ("ky", "liem_trinh")):
        f = FACTS[f"f.han.luu_tu_hoa.{hoa}"]
        assert (f["type"], f["hoa"], f["host_star"], f["palace"]) == ("luu_tu_hoa", f"hoa_{hoa}", star, where[star])
    # Liêm Trinh mang Hóa Lộc gốc (năm Giáp Tuất) nay thêm Lưu Hóa Kỵ: ghi Hóa gốc của sao để luận Lộc Kỵ gặp nhau
    assert FACTS["f.han.luu_tu_hoa.ky"]["hoa_goc"] == ["hoa_loc"]
    assert FACTS["f.han.luu_tu_hoa.loc"]["hoa_goc"] == []


def test_monthly_starts_at_flowing_dau_quan():
    # Tháng Giêng năm xem = lưu Đẩu Quân: từ Thái Tuế năm xem đếm nghịch tới tháng sinh, rồi thuận tới giờ sinh
    # (cùng công thức Đẩu Quân gốc của lasotuvi: chiNam − tháng + giờ); các tháng sau đếm thuận (docs/decisions/010).
    from tuvi_engine.chart import BRANCHES

    tb = CHART["center"]
    months = [FACTS[f"f.han.luu_nguyet.{k}"] for k in range(1, 13)]
    assert all(f["type"] == "luu_nguyet" and f["thang"] == k for k, f in enumerate(months, 1))
    start = (BRANCHES.index("ngo") - (tb["lunar"]["m"] - 1) + CHART["meta"]["input"]["hour"]) % 12  # 2026 Bính Ngọ
    assert [f["branch"] for f in months] == [BRANCHES[(start + i) % 12] for i in range(12)]
    by_branch = {p["branch"]: p["name"] for p in CHART["palaces"]}
    assert all(f["palace"] == by_branch[f["branch"]] for f in months)
    # Đẩu Quân gốc trên lá số = công thức này áp cho năm sinh
    dau_quan = next(p["branch"] for p in CHART["palaces"] for s in p["stars"] if s["id"] == "dau_quan")
    natal = (BRANCHES.index(tb["stem_branch"]["year"].split("_")[1]) - (tb["lunar"]["m"] - 1) + CHART["meta"]["input"]["hour"]) % 12
    assert dau_quan == BRANCHES[natal]


def test_decade_map():
    # 12 chặng đại hạn theo thứ tự tuổi, mỗi chặng 10 năm, chính tinh kèm đắc tính, chặng hiện tại đánh dấu
    chang = sorted((f for f in FACTS.values() if f["type"] == "dai_han"), key=lambda f: f["range"][0])
    assert len(chang) == 12 and all(f["id"] == f"f.han.dai_han.{f['palace']}" for f in chang)
    starts = [f["range"][0] for f in chang]
    assert starts == [starts[0] + 10 * i for i in range(12)] and all(f["range"][1] == f["range"][0] + 9 for f in chang)
    current = [f for f in chang if f["hien_tai"]]
    assert len(current) == 1 and current[0]["palace"] == FACTS["f.han.dai_han_hien_tai"]["palace"]
    menh = next(f for f in chang if f["palace"] == "menh")
    assert menh["chinh"] == [{"star": "that_sat", "brightness": "M"}]
