from datetime import date

import pytest

from tuvi_engine.chart import build_chart
from tuvi_engine.facts import build_facts, destiny_base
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
    assert FACTS["f.menh.thien_ma.flowing"]["flowing"] is True


def test_trine():
    f = FACTS["f.menh.trine"]
    assert [p["palace"] for p in f["trine_palaces"]] == ["quan_loc", "tai_bach"]
    assert f["opposite"]["palace"] == "thien_di"
    assert {"that_sat", "pha_quan", "tham_lang", "tu_vi", "thien_phu"} <= set(f["stars"])


def test_tu_hoa():
    f = FACTS["f.transformation.ky"]
    assert (f["host_star"], f["palace"]) == ("thai_duong", "dien_trach")
    assert FACTS["f.transformation.loc"]["host_star"] == "liem_trinh"


def test_malefic_convergence():
    # tam phương Thân–Tý–Thìn–Dần không có lục sát
    assert FACTS["f.menh.malefic_convergence"]["stars"] == []
    # Huynh Đệ (Mùi): Địa Kiếp, Linh Tinh tại cung
    assert {s["star"] for s in FACTS["f.huynh_de.malefic_convergence"]["stars"]} >= {"dia_kiep", "linh_tinh"}


def test_flanking():
    # Tài Bạch (Thìn) giáp Mão (Kình Dương) và Tỵ — không có cặp đủ hai sao
    f = FACTS["f.tai_bach.flank"]
    assert {f["left"]["branch"], f["right"]["branch"]} == {"mao", "ti"}
    # Nô Bộc (Sửu) giáp Tý và Dần: Dần có Văn Xương, Tý có Văn Khúc → Xương Khúc giáp
    assert "xuong_khuc" in FACTS["f.no_boc.flank"]["pairs"]


def test_voids():
    assert FACTS["f.menh.tuan"]["type"] == "voids"
    assert "f.menh.triet" in FACTS
    assert "f.quan_loc.tuan" not in FACTS


def test_no_main_star_only_when_empty_palace():
    assert not any(f["type"] == "no_main_star" for f in FACTS.values())


def test_period_decade_minor_limit():
    decade_fact = FACTS["f.period.current_decade"]
    assert (decade_fact["age"], decade_fact["palace"], decade_fact["range"]) == (33, "phuc_duc", [24, 33])
    minor_fact = FACTS["f.period.minor_limit"]
    assert (minor_fact["palace"], minor_fact["year_branch"]) == ("quan_loc", "ngo")


def test_period_compared_with_natal():
    # Lớp đối chiếu hạn với lá số gốc: tam phương của cung hạn, trùng Mệnh/Thân, Tuần Triệt, giai đoạn trong đại hạn
    decade_fact = FACTS["f.period.current_decade"]
    assert [p["palace"] for p in decade_fact["trine_palaces"]] == ["thien_di", "phu_the"] and decade_fact["opposite"]["palace"] == "tai_bach"
    assert decade_fact["coincides"] == [] and decade_fact["voids"] == [] and decade_fact["phase"] == "late"  # 33 tuổi, hạn 24–33
    minor_fact = FACTS["f.period.minor_limit"]
    # Tiểu hạn ở Quan Lộc (Tý): Thân cư Quan Lộc; không nằm trong tam phương đại hạn (Phúc Đức ở Tuất)
    assert minor_fact["coincides"] == ["than"] and minor_fact["coincides_decade"] is None
    assert minor_fact["yearly_thai_tue"]["branch"] == "ngo" and minor_fact["yearly_thai_tue"]["palace"] == "phu_the"
    assert [p["palace"] for p in minor_fact["trine_palaces"]] == ["tai_bach", "menh"] and minor_fact["opposite"]["palace"] == "phu_the"


def test_period_coincides_decade():
    # 1994-04-23 giờ Thân nam, năm xem 2024 (Giáp Thìn): tiểu hạn ở cung có tiểu hạn Thìn
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2024))
    facts = {f["id"]: f for f in build_facts(chart)["facts"]}
    minor_fact, decade_fact = facts["f.period.minor_limit"], facts["f.period.current_decade"]
    expected = "same_palace" if minor_fact["branch"] == decade_fact["branch"] else (
        "trine" if minor_fact["branch"] in {p["branch"] for p in (*decade_fact["trine_palaces"], decade_fact["opposite"])} else None)
    assert minor_fact["coincides_decade"] == expected and decade_fact["phase"] == "late"  # 31 tuổi: năm thứ 8 của hạn 24–33


def test_body_palace():
    assert (FACTS["f.body_palace"]["palace"], FACTS["f.body_palace"]["branch"]) == ("quan_loc", "ty")


def test_group_minor_stars():
    from tuvi_engine.facts import STAR_GROUP
    from tuvi_engine.stars import STAR_ID

    assert set(STAR_GROUP) <= set(STAR_ID.values())
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    by_id = {f["id"]: f for f in build_facts(chart)["facts"]}
    assert by_id["f.menh.that_sat"]["group"] == "main"
    assert by_id["f.menh.huu_bat"]["group"] == "six_auspicious"
    assert by_id["f.menh.thien_ma"]["group"] == "loc_ma"


def test_minor_stars_around_palace():
    chart = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))
    f = next(f for f in build_facts(chart)["facts"] if f["id"] == "f.menh.minor_stars")
    assert [c["star"] for c in f["main"]] == ["that_sat"] and f["main"][0]["brightness"] == "M"
    assert "huu_bat" in f["same_palace"]["six_auspicious"] and "thien_ma" in f["same_palace"]["loc_ma"]
    assert "loc_ton" in f["opposite"]["loc_ma"]
    assert "other" not in f["opposite"] and "other" not in f["trine_palaces"]


def test_yearly_transformation_by_view_year_stem():
    # 2026 Bính Ngọ: Lưu Hóa Lộc Thiên Đồng, Quyền Thiên Cơ, Khoa Văn Xương, Kỵ Liêm Trinh; cung = cung sao đó trên lá số gốc
    where = {s["id"]: p["name"] for p in CHART["palaces"] for s in p["stars"] if not s.get("flowing")}
    for transformation, star in (("loc", "thien_dong"), ("quyen", "thien_co"), ("khoa", "van_xuong"), ("ky", "liem_trinh")):
        f = FACTS[f"f.period.yearly_transformation.{transformation}"]
        assert (f["type"], f["transformation"], f["host_star"], f["palace"]) == ("yearly_transformation", f"hoa_{transformation}", star, where[star])
    # Liêm Trinh mang Hóa Lộc gốc (năm Giáp Tuất) nay thêm Lưu Hóa Kỵ: ghi Hóa gốc của sao để luận Lộc Kỵ gặp nhau
    assert FACTS["f.period.yearly_transformation.ky"]["natal_transformations"] == ["hoa_loc"]
    assert FACTS["f.period.yearly_transformation.loc"]["natal_transformations"] == []


def test_monthly_starts_at_flowing_dau_quan():
    # Tháng Giêng năm xem = lưu Đẩu Quân: từ Thái Tuế năm xem đếm nghịch tới tháng sinh, rồi thuận tới giờ sinh
    # (cùng công thức Đẩu Quân gốc của lasotuvi: chiNam − tháng + giờ); các tháng sau đếm thuận (docs/decisions/010).
    from tuvi_engine.chart import BRANCHES

    center = CHART["center"]
    months = [FACTS[f"f.period.monthly.{k}"] for k in range(1, 13)]
    assert all(f["type"] == "monthly" and f["month"] == k for k, f in enumerate(months, 1))
    start = (BRANCHES.index("ngo") - (center["lunar"]["m"] - 1) + CHART["meta"]["input"]["hour"]) % 12  # 2026 Bính Ngọ
    assert [f["branch"] for f in months] == [BRANCHES[(start + i) % 12] for i in range(12)]
    by_branch = {p["branch"]: p["name"] for p in CHART["palaces"]}
    assert all(f["palace"] == by_branch[f["branch"]] for f in months)
    # Đẩu Quân gốc trên lá số = công thức này áp cho năm sinh
    dau_quan = next(p["branch"] for p in CHART["palaces"] for s in p["stars"] if s["id"] == "dau_quan")
    natal = (BRANCHES.index(center["stem_branch"]["year"].split("_")[1]) - (center["lunar"]["m"] - 1) + CHART["meta"]["input"]["hour"]) % 12
    assert dau_quan == BRANCHES[natal]


def test_decade_map():
    # 12 chặng đại hạn theo thứ tự tuổi, mỗi chặng 10 năm, chính tinh kèm đắc tính, chặng hiện tại đánh dấu
    chang = sorted((f for f in FACTS.values() if f["type"] == "decade"), key=lambda f: f["range"][0])
    assert len(chang) == 12 and all(f["id"] == f"f.period.decade.{f['palace']}" for f in chang)
    starts = [f["range"][0] for f in chang]
    assert starts == [starts[0] + 10 * i for i in range(12)] and all(f["range"][1] == f["range"][0] + 9 for f in chang)
    current = [f for f in chang if f["current"]]
    assert len(current) == 1 and current[0]["palace"] == FACTS["f.period.current_decade"]["palace"]
    menh = next(f for f in chang if f["palace"] == "menh")
    assert menh["main"] == [{"star": "that_sat", "brightness": "M"}]


def test_destiny_base():
    # Sơn Đầu Hỏa, Kim Tứ Cục: Hỏa khắc Kim. Mệnh chủ, Thân chủ theo chi năm Tuất (docs/decisions/001)
    assert FACTS["f.destiny_base"] == {
        "id": "f.destiny_base", "type": "destiny_base", "nayin": "son_dau_hoa", "nayin_element": "hoa",
        "cuc": "kim_tu_cuc", "cuc_element": "kim", "relation": "menh_khac_cuc", "life_ruler": "loc_ton", "body_ruler": "van_xuong",
    }


@pytest.mark.parametrize("menh,cuc,relation", [
    ("hoa", "hoa", "binh_hoa"), ("hoa", "moc", "cuc_sinh_menh"), ("hoa", "tho", "menh_sinh_cuc"),
    ("hoa", "thuy", "cuc_khac_menh"), ("hoa", "kim", "menh_khac_cuc"),
])
def test_destiny_base_relation(menh, cuc, relation):
    center = {"nayin": f"x_{menh}", "cuc": {"id": f"{cuc}_y_cuc"}, "life_ruler": "loc_ton", "body_ruler": "van_xuong"}
    assert destiny_base(center)["relation"] == relation
