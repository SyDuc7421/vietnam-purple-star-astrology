from datetime import date

import pytest

from tuvi_engine.chart import build_chart
from tuvi_engine.context import build_context, chart_hash
from tuvi_engine.normalize import ChartInput


@pytest.fixture(scope="module")
def chart():
    return build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026))


def test_tong_quan_lay_menh_va_tam_phuong(chart):
    ctx = build_context(chart, "tong_quan")
    assert ctx["focus"]["palace"] == "menh"
    palaces = {f["palace"] for f in ctx["facts"] if f["type"] == "star_in_palace"}
    assert "menh" in palaces and palaces <= {"menh", "quan_loc", "tai_bach", "thien_di",
                                              next(p["name"] for p in chart["palaces"] if p["is_than"])}
    assert not any(f.get("luu") for f in ctx["facts"])
    assert {m["palace"] for m in ctx["matches"]} <= {"menh"}
    assert ctx["kb"] and len({e["key"] for e in ctx["kb"]}) == len(ctx["kb"])
    assert ctx["kb"][-1]["key"].startswith(("cung.", "sao.")) or len(ctx["kb"]) > 1


def test_kb_uu_tien_chinh_tinh_truoc(chart):
    ctx = build_context(chart, "tong_quan")
    first = ctx["kb"][0]["key"]
    assert first.count(".") == 2 and first.split(".")[1] == "menh"


def test_cung_va_han(chart):
    assert build_context(chart, "cung.tai_bach")["focus"]["palace"] == "tai_bach"
    dai = build_context(chart, "dai_han_hien_tai")
    assert any(f["id"] == "f.han.dai_han_hien_tai" for f in dai["facts"])
    assert any(e["key"] == "han.huong_dan" for e in dai["kb"])
    luu = build_context(chart, "luu_nien")
    assert any(f["id"] == "f.han.tieu_han" for f in luu["facts"])
    assert any(f.get("luu") for f in luu["facts"])


def test_section_sai(chart):
    with pytest.raises(ValueError, match="INVALID_SECTION"):
        build_context(chart, "cung.khong_co")


def test_hash_on_dinh_va_khac_nam_xem(chart):
    other = build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2027))
    assert chart_hash(chart) == chart_hash(build_chart(ChartInput(dob=date(1994, 4, 23), hour=8, gender="male", view_year=2026)))
    assert chart_hash(chart) != chart_hash(other)


def test_lexicon_du_glossary_va_glossary_chi_thuat_ngu_lien_quan(chart):
    ctx = build_context(chart, "tong_quan")
    assert len(ctx["lexicon"]) > len(ctx["glossary"]) > 0
    assert all("gloss" in g for g in ctx["glossary"])


def test_api_context():
    from fastapi.testclient import TestClient

    from tuvi_engine.api import app
    c = TestClient(app)
    ok = c.post("/v1/context", json={"dob": "1994-04-23", "hour": 8, "gender": "male", "section": "tong_quan"})
    assert ok.status_code == 200 and ok.json()["section"] == "tong_quan"
    bad = c.post("/v1/context", json={"dob": "1994-04-23", "hour": 8, "gender": "male", "section": "xyz"})
    assert bad.status_code == 422 and bad.json()["error"]["code"] == "INVALID_SECTION"


@pytest.mark.parametrize("section", ["tong_quan", "dai_han_hien_tai", "luu_nien", "cung.tai_bach"])
def test_la_so_co_sat_tinh_hoi(section):
    # sat_tinh_hoi.stars là danh sách {star, palace, branch}, không phải id
    c = build_chart(ChartInput(dob=date(2002, 4, 24), hour=3, gender="male", view_year=2026))
    ctx = build_context(c, section)
    sat = [f for f in ctx["facts"] if f["type"] == "sat_tinh_hoi" and f["stars"]]
    assert sat or section != "luu_nien"
    ids = {g["id"] for g in ctx["glossary"]}
    for f in sat:
        assert {s["star"] for s in f["stars"]} <= ids


def test_kb_co_phu_tinh_dong_cung_truoc(chart):
    ctx = build_context(chart, "tong_quan")
    keys = [e["key"] for e in ctx["kb"]]
    phu = [k for k in keys if k.startswith("sao.") and k != "sao.that_sat"]
    # Mệnh Thân có Hữu Bật, Thiên Mã đồng cung → có KB, xếp trước phụ tinh ở cung khác
    assert {"sao.huu_bat", "sao.thien_ma"} <= set(phu)
    assert phu.index("sao.huu_bat") < 3


def test_kb_thong_le_nghe_va_than_the(chart):
    """Quan Lộc: nghề theo chính tinh tam hợp Mệnh–Tài–Quan. Tật Ách: vùng cơ thể theo sao ở cung."""
    by = {p["name"]: p for p in chart["palaces"]}
    chinh = {s["id"] for n in ("menh", "tai_bach", "quan_loc") for s in by[n]["stars"] if s["kind"] == "chinh" and not s.get("luu")}
    keys = {e["key"] for e in build_context(chart, "cung.quan_loc")["kb"]}
    assert chinh and {f"nghe.{s}" for s in chinh} <= keys
    keys = {e["key"] for e in build_context(chart, "cung.tat_ach")["kb"]}
    assert any(k.startswith("than_the.") for k in keys)
    assert not any(k.startswith("nghe.") for k in keys)


def test_han_co_sao_nhap_han(chart):
    """Đại hạn, lưu niên: thêm han_sao.<sao> (bài nhập hạn ca) cho chính tinh ở cung hạn."""
    for section in ("dai_han_hien_tai", "luu_nien"):
        ctx = build_context(chart, section)
        focus = next(p for p in chart["palaces"] if p["branch"] == ctx["focus"]["branch"])
        chinh = [s["id"] for s in focus["stars"] if s["kind"] == "chinh" and not s.get("luu")]
        keys = {e["key"] for e in ctx["kb"]}
        assert any(k.startswith("han_sao.") for k in keys)
        assert all(f"han_sao.{s}" in keys for s in chinh)


def test_kb_co_chinh_tinh_tam_phuong(chart):
    """KB không cắt theo ngân sách: có ý nghĩa chính tinh của các cung tam phương, đúng cung của nó."""
    ctx = build_context(chart, "cung.tai_bach")
    by = {p["name"]: p for p in chart["palaces"]}
    keys = {e["key"] for e in ctx["kb"]}
    for name in ("menh", "quan_loc"):
        for s in by[name]["stars"]:
            if s["kind"] == "chinh" and not s.get("luu") and s.get("brightness"):
                assert any(k.startswith(f"{s['id']}.{name}.") for k in keys)
