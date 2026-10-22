"""Context assembly cho luận giải AI (SPEC §7.2): Chart → facts + cách cục + KB + glossary theo section.

Section (SPEC §7.3): tong_quan · cung.<cung> · dai_han_hien_tai · luu_nien.
KB cắt theo ngân sách ký tự, ưu tiên: chính tinh > cách cục > Tứ Hóa > còn lại.
Câu phú (verses) chỉ có ở tong_quan và cung.<cung>: phú luận cung gốc, không luận hạn.
"""

import hashlib
import json

from tuvi_engine.facts import build_facts, tam_phuong_branches
from tuvi_engine.kb import brightness_group, load_glossary, load_kb
from tuvi_engine.phu import match_phu
from tuvi_engine.rules import match_rules

SECTIONS = ("tong_quan", "dai_han_hien_tai", "luu_nien")
PALACES = (
    "menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc",
    "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de",
)
KB_BUDGET = 9000  # ký tự
HOA = ("hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky")
MAX_VERSES = 5


def chart_hash(chart: dict) -> str:
    canonical = json.dumps(chart, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(canonical.encode()).hexdigest()


def _focus(chart: dict, facts: list[dict], section: str) -> tuple[str, list[str]]:
    """(cung chính của section, các địa chi cần lấy facts)"""
    tb = chart["thien_ban"]
    if section == "tong_quan":
        b = tb["cung_menh"]
        return b, [b, *tam_phuong_branches(b), tb["cung_than"]]
    if section.startswith("cung."):
        name = section.removeprefix("cung.")
        b = next(p["branch"] for p in chart["palaces"] if p["name"] == name)
        return b, [b, *tam_phuong_branches(b)]
    fid = "f.han.dai_han_hien_tai" if section == "dai_han_hien_tai" else "f.han.tieu_han"
    han = next((f for f in facts if f["id"] == fid), None)
    if han is None:
        raise ValueError("NO_DAI_HAN: Năm xem chưa vào đại hạn nào")
    return han["branch"], [han["branch"], *tam_phuong_branches(han["branch"])]


def build_context(chart: dict, section: str) -> dict:
    if section not in SECTIONS and section.removeprefix("cung.") not in PALACES:
        raise ValueError(f"INVALID_SECTION: Section không hợp lệ: {section}")
    all_facts = build_facts(chart)["facts"]
    rules = match_rules(chart)
    by_branch = {p["branch"]: p for p in chart["palaces"]}
    focus, branches = _focus(chart, all_facts, section)
    focus_palace = by_branch[focus]["name"]
    names = {by_branch[b]["name"] for b in branches}
    luu = section == "luu_nien"

    def keep(f: dict) -> bool:
        if f["type"] == "star_in_palace":
            return f["palace"] in names and (not f["luu"] or luu)
        if f["type"] in ("tam_phuong", "sat_tinh_hoi", "giap_cung", "vcd", "tuan_triet"):
            return f["palace"] == focus_palace or (f["type"] == "tuan_triet" and f["palace"] in names)
        if f["type"] == "han":
            return (f["id"] == "f.han.dai_han_hien_tai") == (section == "dai_han_hien_tai") and section in (
                "dai_han_hien_tai", "luu_nien")
        return f["type"] in ("tu_hoa", "than_cu")

    facts = [f for f in all_facts if keep(f)]
    # Lưu niên: thêm sao lưu ở mọi cung (Lưu Thái Tuế, Lưu Lộc Tồn, Lưu Tứ Hóa…)
    if luu:
        facts += [f for f in all_facts if f["type"] == "star_in_palace" and f["luu"] and f not in facts]
    matches = [m for m in rules["matches"] if m["palace"] == focus_palace]

    # KB theo thứ tự ưu tiên
    entries, kb_version = load_kb()
    keys: list[str] = []
    focus_stars = [s for s in by_branch[focus]["stars"] if s["kind"] == "chinh" and not s.get("luu")]
    vcd_from = None
    if not focus_stars:  # Vô Chính Diệu: mượn chính tinh cung xung chiếu
        vcd_from = by_branch[tam_phuong_branches(focus)[2]]
        focus_stars = [s for s in vcd_from["stars"] if s["kind"] == "chinh"]
    for s in focus_stars:
        if s.get("brightness"):
            keys.append(f"{s['id']}.{focus_palace}.{brightness_group(s['brightness'])}")
    for m in matches:
        keys += [m["name_key"], *(e["note_key"] for e in m["effects"])]
    for f in facts:
        if f["type"] == "tu_hoa" and f["palace"] in names:
            keys.append(f"{f['hoa']}.{f['palace']}")
    if section == "dai_han_hien_tai":
        keys += [f"dai_han.{focus_palace}", "han.huong_dan"]
    if section == "luu_nien":
        keys += [f"tieu_han.{focus_palace}", "han.huong_dan"]
    keys += [f"cung.{focus_palace}", *(f"sao.{s['id']}" for s in focus_stars)]

    kb, used = [], 0
    for k in dict.fromkeys(keys):
        if k in entries and used + len(entries[k]["body"]) <= KB_BUDGET:
            kb.append({"key": k, "body": entries[k]["body"]})
            used += len(entries[k]["body"])

    # Glossary: đủ cho validator (lexicon), kèm gloss cho các thuật ngữ có trong context (prompt)
    glossary = load_glossary()
    mentioned = {f.get("star") for f in facts} | {m["rule_id"] for m in matches} | names
    for f in facts:
        # sat_tinh_hoi.stars là [{star, palace, branch}], các fact khác là [id]
        mentioned.update(s["star"] if isinstance(s, dict) else s for s in f.get("stars", []))
    tb = chart["thien_ban"]
    age = tb["view_year"] - tb["lunar"]["y"] + 1
    return {
        "section": section,
        "focus": {"palace": focus_palace, "branch": focus, "vcd_from": vcd_from and vcd_from["name"]},
        "chart_hash": chart_hash(chart),
        "versions": {"engine": chart["meta"]["engine_version"], "rules": rules["rules_version"], "kb": kb_version},
        "subject": {
            "gender": chart["meta"]["input"]["gender"],
            "age": age,
            "view_year": tb["view_year"],
            "lunar_year": tb["lunar"]["y"],
            "am_duong": tb["am_duong"],
            "ban_menh": tb["ban_menh"],
            "cuc": tb["cuc"]["id"],
            "can_chi_year": tb["can_chi"]["year"],
        },
        # Mốc hợp lệ cho validator (SPEC §7.5 mục 3)
        "limits": {
            "ages": [1, max(p["dai_han"] + 9 for p in chart["palaces"])],
            "years": [tb["lunar"]["y"], tb["lunar"]["y"] + max(p["dai_han"] + 9 for p in chart["palaces"])],
        },
        "facts": facts,
        "matches": matches,
        "kb": kb,
        "verses": match_phu(chart, focus_palace)[:MAX_VERSES] if section not in ("dai_han_hien_tai", "luu_nien") else [],
        "glossary": [g for g in glossary if g["id"] in mentioned],
        "lexicon": [
            {k: g[k] for k in ("id", "kind", "label", "aliases", "forbidden_literal")} for g in glossary
        ],
    }

