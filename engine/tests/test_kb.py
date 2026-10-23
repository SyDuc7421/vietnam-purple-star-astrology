"""Knowledge base (SPEC §7.1): độ phủ key, glossary, quy tắc ngôn ngữ (§1.3, §7.5)."""

import json
import re
from datetime import date
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from tuvi_engine.api import app
from tuvi_engine.chart import PALACE_NAMES, build_chart
from tuvi_engine.kb import brightness_group, load_glossary, load_kb
from tuvi_engine.normalize import ChartInput
from tuvi_engine.rules import load_rules
from tuvi_engine.stars import CHINH_TINH, STAR_ID, TRANG_SINH_ID

KB, KB_VERSION = load_kb()
GLOSSARY = load_glossary()
RULES, _ = load_rules()


def test_entry_hop_le():
    assert len(KB_VERSION) == 12
    for key, e in KB.items():
        assert e["key"] == key
        assert e["status"] in ("draft", "agent_reviewed", "expert_reviewed")
        assert e["sources"] and e["version"] >= 1 and e["body"].strip()


def test_moi_key_rule_tham_chieu_deu_co_entry():
    # Tiêu chí thoát M4 (SPEC §11)
    keys = {r["name_key"] for r in RULES} | {m["note_key"] for r in RULES for m in r.get("modifiers", [])}
    assert sorted(keys - KB.keys()) == []


# Bảng đắc tính của engine (lasotuvi, theo tuvidaiviet) không có hãm cho hai sao này → không có entry .ham
KHONG_HAM = {"tu_vi", "thien_phu"}


def test_du_star_palace_star_general_palace():
    groups = ("mieu_vuong", "dac_binh", "ham")
    want = {f"{s}.{p}.{g}" for s in CHINH_TINH for p in PALACE_NAMES for g in groups if not (g == "ham" and s in KHONG_HAM)}
    assert sorted(want - KB.keys()) == []
    assert [k for k in KB if k.endswith(".ham") and k.split(".")[0] in KHONG_HAM] == []
    assert [s for s in STAR_ID.values() if f"sao.{s}" not in KB] == []
    assert [p for p in PALACE_NAMES if f"cung.{p}" not in KB] == []


def test_glossary_phu_moi_id():
    by_kind = {}
    for t in GLOSSARY:
        by_kind.setdefault(t["kind"], set()).add(t["id"])
    assert set(STAR_ID.values()) <= by_kind["star"]
    assert set(PALACE_NAMES) <= by_kind["palace"]
    assert set(TRANG_SINH_ID.values()) <= by_kind["trang_sinh"]
    assert {r["id"] for r in RULES} <= by_kind["cach"]
    for t in GLOSSARY:
        assert t["label"] and t["gloss"]


def test_khong_dich_nghia_den_va_khong_chu_han():
    forbidden = {phrase.lower(): t["label"] for t in GLOSSARY for phrase in t["forbidden_literal"]}
    han = re.compile(r"[㐀-鿿]")
    for key, e in KB.items():
        text = e["body"].lower()
        hits = [f"{p} ({label})" for p, label in forbidden.items() if p in text]
        assert not hits, (key, hits)
        assert not han.search(e["body"]), key


# Mức cấm của lời khuyên (kb/README "Lời khuyên"): sinh mạng, bệnh hiểm nghèo, quyết định lớn thay người xem.
CAM = re.compile(
    r"(?<![\w])(chết|tử vong|qua đời|mất mạng|yểu mệnh|đoản thọ|ung thư|đột quỵ|tai biến|xơ gan|tiểu đường|suy thận"
    r"|nên (ly hôn|ly dị|chia tay|bỏ (vợ|chồng)|kiện|bỏ việc|nghỉ việc))(?![\w])"
)
# Chính tinh đã viết lại entry star_palace theo sách, từng cung; thêm sao sau mỗi lô.
DA_SINH_LAI = {"tu_vi", "thien_co"}


def test_khong_sinh_menh_va_quyet_dinh_lon():
    assert [(k, m.group()) for k, e in KB.items() if (m := CAM.search(e["body"].lower()))] == []


def test_can_luu_y_rieng_tung_cung():
    """Lỗi cũ: một câu "Cần lưu ý" chép cho cả 12 cung của một sao."""
    seen = {}
    for k in KB:
        if k.split(".")[0] in DA_SINH_LAI and "**Cần lưu ý:**" in KB[k]["body"]:
            seen.setdefault(KB[k]["body"].split("**Cần lưu ý:**")[1].strip(), []).append(k)
    assert [ks for ks in seen.values() if len(ks) > 1] == []


def test_star_palace_dung_nhan_chuan():
    label = {t["id"]: t["label"] for t in GLOSSARY if t["kind"] == "star"}
    for s in CHINH_TINH:
        assert label[s] in KB[f"{s}.menh.mieu_vuong"]["body"]


@pytest.mark.parametrize(("code", "group"), [("M", "mieu_vuong"), ("V", "mieu_vuong"), ("D", "dac_binh"),
                                             ("B", "dac_binh"), ("H", "ham"), (None, None)])
def test_brightness_group(code, group):
    assert brightness_group(code) == group


client = TestClient(app)


def test_api_kb_get():
    r = client.get("/v1/kb/that_sat.menh.mieu_vuong")
    assert r.status_code == 200
    assert r.json()["entry"]["key"] == "that_sat.menh.mieu_vuong"
    assert r.json()["kb_version"] == KB_VERSION
    assert client.get("/v1/kb/khong_co").json()["error"]["code"] == "KB_NOT_FOUND"


def test_api_kb_lookup():
    r = client.post("/v1/kb/lookup", json={"keys": ["cung.menh", "cach.sat_pha_tham", "khong_co"]})
    body = r.json()
    assert set(body["entries"]) == {"cung.menh", "cach.sat_pha_tham"}
    assert body["missing"] == ["khong_co"]


def test_tu_hoa_theo_cung_va_luan_han():
    hoa = [f"{h}.{p}" for h in ("hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky") for p in PALACE_NAMES]
    han = [f"{k}.{p}" for k in ("dai_han", "tieu_han") for p in PALACE_NAMES] + ["han.huong_dan"]
    assert [k for k in hoa + han if k not in KB] == []


def test_khong_ham_dung_voi_engine():
    for path in sorted((Path(__file__).parent / "golden").glob("*.json")):
        i = json.loads(path.read_text("utf-8"))["input"]
        chart = build_chart(ChartInput(dob=date.fromisoformat(i["dob"]), hour=i["hour"], gender=i["gender"],
                                       region=i["region"], ty_muon=i["ty_muon"], view_year=i["view_year"]))
        for p in chart["palaces"]:
            for st in p["stars"]:
                assert not (st["id"] in KHONG_HAM and st.get("brightness") == "H"), (path.stem, st)
