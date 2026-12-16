"""Knowledge base (SPEC §7.1): độ phủ key, glossary, quy tắc ngôn ngữ (§1.3, §7.5)."""

import re
from datetime import date, timedelta

import pytest
from fastapi.testclient import TestClient

from tuvi_engine.api import app
from tuvi_engine.chart import PALACE_NAMES, build_chart
from tuvi_engine.kb import brightness_group, load_glossary, load_kb
from tuvi_engine.normalize import ChartInput
from tuvi_engine.rules import load_rules
from tuvi_engine.stars import MAIN_STARS, STAR_ID, LIFE_STAGE_ID

KB, KB_VERSION = load_kb()
GLOSSARY = load_glossary()
RULES, _ = load_rules()


def test_entries_valid():
    assert len(KB_VERSION) == 12
    for key, e in KB.items():
        assert e["key"] == key
        assert e["status"] in ("draft", "agent_reviewed", "expert_reviewed")
        assert e["sources"] and e["version"] >= 1 and e["body"].strip()


def test_every_rule_key_has_entry():
    # Tiêu chí thoát M4 (SPEC §11)
    keys = {r["name_key"] for r in RULES} | {m["note_key"] for r in RULES for m in r.get("modifiers", [])}
    assert sorted(keys - KB.keys()) == []




def _nhom_tren_la_so_that() -> dict[str, set[str]]:
    """Nhóm đắc tính mỗi chính tinh thực sự có trên lá số (bảng engine + BRIGHTNESS_BOOK)."""
    seen = {s: set() for s in MAIN_STARS}
    d = date(1984, 2, 2)
    while d < date(1986, 2, 2):
        for h in range(12):
            for p in build_chart(ChartInput(dob=d, hour=h, gender="male"))["palaces"]:
                for st in p["stars"]:
                    if st["id"] in seen and not st.get("flowing"):
                        seen[st["id"]].add(brightness_group(st.get("brightness")))
        d += timedelta(days=5)
    return seen


def test_du_star_palace_star_general_palace():
    """star_palace có đúng các nhóm đắc tính xuất hiện trên lá số: không thiếu, không thừa entry không bao giờ dùng."""
    groups = _nhom_tren_la_so_that()
    want = {f"{s}.{p}.{g}" for s, gs in groups.items() for g in gs for p in PALACE_NAMES}
    have = {k for k in KB if k.split(".")[0] in MAIN_STARS and k.count(".") == 2}
    assert sorted(want - have) == []
    assert sorted(have - want) == []
    assert [s for s in STAR_ID.values() if f"star.{s}" not in KB] == []
    assert [p for p in PALACE_NAMES if f"palace.{p}" not in KB] == []
    assert [s for s in MAIN_STARS if any(f"{k}.{s}" not in KB for k in ("career", "body", "period_star"))] == []


def test_glossary_covers_every_id():
    by_kind = {}
    for t in GLOSSARY:
        by_kind.setdefault(t["kind"], set()).add(t["id"])
    assert set(STAR_ID.values()) <= by_kind["star"]
    assert set(PALACE_NAMES) <= by_kind["palace"]
    assert set(LIFE_STAGE_ID.values()) <= by_kind["life_stage"]
    assert {r["id"] for r in RULES} <= by_kind["pattern"]
    for t in GLOSSARY:
        assert t["label"] and t["gloss"]


def test_no_literal_translation_no_chinese_chars():
    forbidden = {phrase.lower(): t["label"] for t in GLOSSARY for phrase in t["forbidden_literal"]}
    han = re.compile(r"[㐀-鿿]")
    for key, e in KB.items():
        text = e["body"].lower()
        hits = [f"{p} ({label})" for p, label in forbidden.items() if p in text]
        assert not hits, (key, hits)
        assert not han.search(e["body"]), key


# Mức cấm của lời khuyên (kb/README "Lời khuyên"): sinh mạng, bệnh hiểm nghèo, quyết định lớn thay người xem.
CAM = re.compile(
    r"(?<![\w])(chết|tử vong|qua đời|mất mạng|yểu mệnh|đoản thọ|sống lâu|trường thọ|tuổi thọ|ung thư|đột quỵ|tai biến|xơ gan|tiểu đường|suy thận|tang sự|tang ma|tang chế|có tang"
    r"|nên (ly hôn|ly dị|chia tay|bỏ (vợ|chồng)|kiện|bỏ việc|nghỉ việc))(?![\w])"
)


def test_no_life_or_major_decisions():
    assert [(k, m.group()) for k, e in KB.items() if (m := CAM.search(e["body"].lower()))] == []


def test_cautions_per_palace():
    """Lỗi cũ: một câu "Cần lưu ý" chép cho cả 12 cung của một sao."""
    seen = {}
    for k in KB:
        if k.split(".")[0] in MAIN_STARS and "**Cần lưu ý:**" in KB[k]["body"]:
            seen.setdefault((k.split(".")[0], KB[k]["body"].split("**Cần lưu ý:**")[1].strip()), []).append(k)
    assert [ks for ks in seen.values() if len(ks) > 1] == []


def test_star_palace_uses_canonical_labels():
    label = {t["id"]: t["label"] for t in GLOSSARY if t["kind"] == "star"}
    for s in MAIN_STARS:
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
    assert client.get("/v1/kb/missing").json()["error"]["code"] == "KB_NOT_FOUND"


def test_api_kb_lookup():
    r = client.post("/v1/kb/lookup", json={"keys": ["palace.menh", "pattern.sat_pha_tham", "missing"]})
    body = r.json()
    assert set(body["entries"]) == {"palace.menh", "pattern.sat_pha_tham"}
    assert body["missing"] == ["missing"]


def test_transformations_by_palace_and_period():
    transformation = [f"{h}.{p}" for h in ("hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky") for p in PALACE_NAMES]
    periods = [f"{k}.{p}" for k in ("decade", "minor_limit") for p in PALACE_NAMES] + ["period.guide"]
    assert [k for k in transformation + periods if k not in KB] == []


def test_book_notes_hidden_from_api():
    """Ý gốc của sách (tù tội, chết…) chỉ lưu trong KB, không trả qua API, không vào body."""
    key = "liem_trinh.menh.ham"
    assert KB[key]["book_notes"]
    assert "book_notes" not in client.get(f"/v1/kb/{key}").json()["entry"]
    assert "book_notes" not in client.post("/v1/kb/lookup", json={"keys": [key]}).json()["entries"][key]
    assert not any(n in KB[key]["body"] for n in KB[key]["book_notes"])


def test_quan_phu_two_rings_split_by_gloss():
    g = {t["id"]: t for t in GLOSSARY}
    assert "vòng Thái Tuế" in g["quan_phu"]["gloss"]
    assert "vòng Bác Sĩ" in g["quan_phu_bs"]["gloss"]


def test_kb_dirs_and_key_prefixes_english():
    from tuvi_engine.kb import kb_dir, load_kb

    dirs = {p.name for p in kb_dir().iterdir() if p.is_dir()}
    assert dirs == {"patterns", "periods", "careers", "palace", "verses", "star_general", "star_palace", "body", "combos",
                    "transformations", "base"}
    prefixes = {k.split(".")[0] for k in load_kb()[0]}
    assert not prefixes & {"cung", "sao", "han", "han_sao", "dai_han", "tieu_han", "nghe", "than_the", "to_hop", "cach"}


def test_destiny_base_kb_complete():
    from tuvi_engine.chart import BODY_RULER, LIFE_RULER

    relations = ("cuc_sinh_menh", "menh_sinh_cuc", "cuc_khac_menh", "menh_khac_cuc", "binh_hoa")
    want = {f"base.menh_cuc.{r}" for r in relations}
    want |= {f"base.life_ruler.{s}" for s in LIFE_RULER} | {f"base.body_ruler.{s}" for s in BODY_RULER}
    assert sorted(want - KB.keys()) == []
