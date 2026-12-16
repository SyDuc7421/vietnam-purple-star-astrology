"""Context assembly cho luận giải AI (SPEC §7.2): Chart → facts + cách cục + KB + glossary theo section.

Section (SPEC §7.3): overview · palace.<cung> · current_decade · yearly · monthly · topic.<chủ đề> · ask.
Hỏi đáp (ask): câu hỏi tự do của người xem, không biết trước chạm cung nào nên lấy cả lá số: sao, fact tổng hợp, cách cục,
tổ hợp, câu phú của 12 cung, hạn hiện tại, Lưu Tứ Hóa, lưu nguyệt; cung Mệnh đứng đầu.
Lưu nguyệt (monthly): 12 tháng âm lịch của năm xem (fact monthly), sao mọi cung kể cả sao lưu, hạn hiện tại, Lưu Tứ Hóa; không có fact
tổng hợp từng cung, không có câu phú; KB: hướng dẫn hạn (period.guide), palace.* của 12 cung, period_star.* của sao ở các cung tháng.
Chuyên đề (topic.*) gom nhiều cung: cung chính đứng đầu TOPICS, các cung còn lại luận liên kết; fact tổng hợp, cách cục,
tổ hợp, câu phú lấy cho mọi cung của chuyên đề; kèm fact hạn hiện tại để gắn chủ đề với giai đoạn.
KB không cắt theo ngân sách (để luận sâu), xếp theo thứ tự: chính tinh cung trọng tâm > tổ hợp sao tại cung > cách cục > Tứ Hóa >
chính tinh các cung tam phương > tổ hợp các cung tam phương > cung, sao chính > phụ tinh.
Phụ tinh xếp theo điểm vị trí (đồng cung 0, xung chiếu 1, tam hợp 2) + điểm nhóm; nhóm "other" chỉ lấy khi đồng cung.
Tầng nền (fact destiny_base: nạp âm, Cục, sinh khắc Mệnh–Cục, Mệnh chủ, Thân chủ) ở overview và ask; KB base.* chỉ overview.
Câu phú (verses) chỉ có ở overview và palace.<cung>: phú luận cung gốc, không luận hạn.
Hạn luận theo thứ tự lá số gốc → đại hạn → tiểu hạn: yearly mang cả fact đại hạn, chính tinh cung đại hạn, KB decade.<cung>
và Lưu Tứ Hóa năm xem (fact yearly_transformation + KB hoa_<x>.<cung>).
"""

import hashlib
import json

from tuvi_engine.facts import build_facts, shift, trine_branches
from tuvi_engine.kb import brightness_group, load_glossary, load_kb
from tuvi_engine.verses import match_verses
from tuvi_engine.rules import match_rules
from tuvi_engine.combos import match_combos

SECTIONS = ("overview", "current_decade", "yearly", "monthly", "ask")
PALACES = (
    "menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc",
    "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de",
)
TRANSFORMATION_IDS = ("hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky")
# Chuyên đề xuyên cung (cách các bài luận trả phí chia chương): cung chính trước, rồi các cung chức năng của chủ đề
TOPICS = {
    "career_finance": ("quan_loc", "tai_bach", "menh", "thien_di", "no_boc"),
    "love_family": ("phu_the", "tu_tuc", "phuc_duc", "dien_trach", "menh"),
    "health": ("tat_ach", "menh", "phuc_duc"),
}
# Thứ tự ưu tiên nhóm phụ tinh khi nạp KB; transformation đã có KB riêng theo cung
MINOR_GROUP_RANK = {"six_malefic": 0, "six_auspicious": 0, "loc_ma": 0, "romance": 1, "punishment": 1, "minor_auspicious": 2, "other": 3}


def chart_hash(chart: dict) -> str:
    canonical = json.dumps(chart, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(canonical.encode()).hexdigest()


def _focus(chart: dict, facts: list[dict], section: str) -> tuple[str, list[str]]:
    """(cung chính của section, các địa chi cần lấy facts)"""
    center = chart["center"]
    if section == "overview":
        b = center["life_branch"]
        return b, [b, *trine_branches(b), center["body_branch"]]
    if section.startswith("palace."):
        name = section.removeprefix("palace.")
        b = next(p["branch"] for p in chart["palaces"] if p["name"] == name)
        return b, [b, *trine_branches(b)]
    if section.startswith("topic."):
        by_name = {p["name"]: p["branch"] for p in chart["palaces"]}
        branches = [by_name[n] for n in TOPICS[section.removeprefix("topic.")]]
        return branches[0], branches
    if section == "ask":
        return center["life_branch"], [shift(center["life_branch"], i) for i in range(12)]
    if section == "monthly":
        months = sorted((f for f in facts if f["type"] == "monthly"), key=lambda f: f["month"])
        return months[0]["branch"], [m["branch"] for m in months]
    fid = "f.period.current_decade" if section == "current_decade" else "f.period.minor_limit"
    period = next((f for f in facts if f["id"] == fid), None)
    if period is None:
        raise ValueError("NO_DECADE: Năm xem chưa vào đại hạn nào")
    branches = [period["branch"], *trine_branches(period["branch"])]
    # Lưu niên: thêm cung đại hạn (bối cảnh 10 năm) nếu chưa nằm trong tam phương tiểu hạn
    if section == "yearly":
        decade = next((f for f in facts if f["id"] == "f.period.current_decade"), None)
        if decade and decade["branch"] not in branches:
            branches.append(decade["branch"])
    return period["branch"], branches


def build_context(chart: dict, section: str) -> dict:
    if section not in SECTIONS and section.removeprefix("palace.") not in PALACES and section.removeprefix("topic.") not in TOPICS:
        raise ValueError(f"INVALID_SECTION: Section không hợp lệ: {section}")
    topic = section.startswith("topic.")
    monthly = section == "monthly"
    ask = section == "ask"
    all_facts = build_facts(chart)["facts"]
    rules = match_rules(chart)
    by_branch = {p["branch"]: p for p in chart["palaces"]}
    focus, branches = _focus(chart, all_facts, section)
    focus_palace = by_branch[focus]["name"]
    names = {by_branch[b]["name"] for b in branches}
    # Cung được lấy fact tổng hợp, cách cục, câu phú: chuyên đề lấy mọi cung của nó, section khác chỉ cung trọng tâm
    deep = names if topic or ask else set() if monthly else {focus_palace}
    flowing = section in ("yearly", "monthly", "ask")

    def keep(f: dict) -> bool:
        if f["type"] == "star_in_palace":
            return f["palace"] in names and (not f["flowing"] or flowing)
        if f["type"] in ("trine", "malefic_convergence", "flanking", "no_main_star", "voids", "minor_stars"):
            return f["palace"] in deep or (f["type"] == "voids" and f["palace"] in names)
        if f["type"] == "period":
            # Đại hạn: chỉ fact đại hạn. Lưu niên, chuyên đề: cả đại hạn (bối cảnh) lẫn tiểu hạn.
            return flowing or topic or (section == "current_decade" and f["id"] == "f.period.current_decade")
        if f["type"] in ("yearly_transformation", "monthly"):
            return flowing and (f["type"] == "yearly_transformation" or monthly or ask)
        if f["type"] in ("decade", "destiny_base"):  # bản đồ 12 chặng, tầng nền bản mệnh: tổng quan và hỏi đáp
            return section == "overview" or ask
        return f["type"] in ("transformation", "body_palace")

    facts = [f for f in all_facts if keep(f)]
    # Lưu niên: thêm sao lưu ở mọi cung (Lưu Thái Tuế, Lưu Lộc Tồn, Lưu Tứ Hóa…)
    if flowing:
        facts += [f for f in all_facts if f["type"] == "star_in_palace" and f["flowing"] and f not in facts]
    matches = [m for m in rules["matches"] if m["palace"] in deep]

    # KB theo thứ tự ưu tiên
    entries, kb_version = load_kb()
    keys: list[str] = []
    focus_stars = [s for s in by_branch[focus]["stars"] if s["kind"] == "main" and not s.get("flowing")]
    borrowed_from = None
    if not focus_stars:  # Vô Chính Diệu: mượn chính tinh cung xung chiếu
        borrowed_from = by_branch[trine_branches(focus)[2]]
        focus_stars = [s for s in borrowed_from["stars"] if s["kind"] == "main"]
    for s in focus_stars:
        if s.get("brightness"):
            keys.append(f"{s['id']}.{focus_palace}.{brightness_group(s['brightness'])}")
    # Tổ hợp sao tại cung (combo): luận cung gốc, như câu phú
    if section not in ("current_decade", "yearly", "monthly"):
        keys += match_combos(chart, focus_palace)
    for m in matches:
        keys += [m["name_key"], *(e["note_key"] for e in m["effects"])]
    for f in facts:
        if f["type"] == "transformation" and f["palace"] in names:
            keys.append(f"{f['transformation']}.{f['palace']}")
    # Lưu Tứ Hóa nhập cung nào thì nạp KB Hóa đó theo cung (cùng nghĩa, prompt nói rõ là Hóa của năm)
    keys += [f"{f['transformation']}.{f['palace']}" for f in facts if f["type"] == "yearly_transformation"]
    # Chính tinh các cung tam phương (và cung Thân ở overview) trong đúng cung của nó: cho thấy cung trọng tâm được hỗ trợ ra sao
    for b in branches[1:]:
        p = by_branch[b]
        keys += [f"{s['id']}.{p['name']}.{brightness_group(s['brightness'])}"
                 for s in p["stars"] if s["kind"] == "main" and not s.get("flowing") and s.get("brightness")]
    # Tổ hợp sao của các cung đó: liên kết cung trọng tâm với cung hội chiếu (đuôi key là cung của tổ hợp)
    if section not in ("current_decade", "yearly", "monthly"):
        for b in branches[1:]:
            keys += match_combos(chart, by_branch[b]["name"])
    # Tầng nền (sinh khắc Mệnh–Cục, Mệnh chủ, Thân chủ): chỉ tổng quan, nhẹ hơn chính tinh nên xếp sau chính tinh tam phương
    base = next((f for f in facts if f["type"] == "destiny_base"), None)
    if base and section == "overview":
        keys += [f"base.menh_cuc.{base['relation']}", f"base.life_ruler.{base['life_ruler']}", f"base.body_ruler.{base['body_ruler']}"]
    if section == "current_decade":
        keys += [f"decade.{focus_palace}", "period.guide"]
    if section == "yearly" or ask:
        minor_limit = next(f for f in facts if f["id"] == "f.period.minor_limit")
        keys += [f"minor_limit.{minor_limit['palace']}", "period.guide"]
        decade = next((f for f in facts if f["id"] == "f.period.current_decade"), None)
        if decade:
            keys.append(f"decade.{decade['palace']}")
    if section in ("current_decade", "yearly"):
        # Sao vào hạn (bài nhập hạn ca): chính tinh trước, rồi sao khác ở cung hạn
        keys += [f"period_star.{s['id']}" for s in (*focus_stars, *by_branch[focus]["stars"]) if not s.get("flowing")]
    if monthly:
        # Mỗi tháng một cung: hướng dẫn hạn, ý nghĩa 12 cung theo thứ tự tháng, sao vào hạn của sao ở các cung đó
        keys += ["period.guide", *(f"palace.{by_branch[b]['name']}" for b in branches)]
        keys += [f"period_star.{s['id']}" for b in branches for s in by_branch[b]["stars"] if not s.get("flowing")]
    else:
        keys += [f"palace.{focus_palace}", *(f"star.{s['id']}" for s in focus_stars)]
    if topic or ask:
        keys += [f"palace.{by_branch[b]['name']}" for b in branches[1:]]
    # KB thông lệ: nghề nghiệp theo chính tinh tam hợp Mệnh–Tài–Quan; vùng cơ thể theo mọi sao ở Tật Ách
    if focus_palace == "quan_loc" and not monthly:
        trine_palaces = [focus, *trine_branches(focus)[:2]]
        keys += [f"career.{s['id']}" for b in trine_palaces for s in by_branch[b]["stars"] if s["kind"] == "main" and not s.get("flowing")]
    if focus_palace == "tat_ach" and not monthly:
        keys += [f"body.{s['id']}" for s in (*focus_stars, *by_branch[focus]["stars"]) if not s.get("flowing")]
    # Phụ tinh: đồng cung (0) > xung chiếu (1) > tam hợp (2). Chuyên đề, hỏi đáp: phụ tinh đồng cung của mọi cung liên quan
    # cũng tính là 0 (bài luận sẽ nhắc tới chúng, cần KB); nhóm "other" chỉ lấy ở cung trọng tâm và các cung chuyên đề.
    position = {focus: 0, trine_branches(focus)[2]: 1, trine_branches(focus)[0]: 2, trine_branches(focus)[1]: 2}
    if topic or ask:
        position.update(dict.fromkeys(branches, 0))
    minor = sorted(
        (
            (pos + MINOR_GROUP_RANK[f["group"]], pos, f["star"])
            for f in facts
            if f["type"] == "star_in_palace" and not f["flowing"] and f["group"] not in ("main", "transformation")
            and (pos := position.get(f["branch"])) is not None
            and (f["group"] != "other" or f["branch"] == focus or (topic and pos == 0))
        )
    )
    if not monthly:
        keys += [f"star.{star}" for _, _, star in minor]
    if flowing:
        # Sao lưu niên (Lưu Thái Tuế, Lộc Tồn, Kình Đà, Thiên Mã, Tang Hổ, Khốc Hư): KB chung của sao, bài luận hạn sẽ dẫn tới
        keys += [f"star.{f['star']}" for f in facts if f["type"] == "star_in_palace" and f["flowing"]]

    # Sao phụ chưa có bài vào hạn (period_star.*): dùng KB chung của sao để đoạn tháng, hạn có căn cứ khi nhắc sao đó
    served = [f"star.{k.removeprefix('period_star.')}" if k.startswith("period_star.") and k not in entries else k for k in keys]
    kb = [{"key": k, "body": entries[k]["body"]} for k in dict.fromkeys(served) if k in entries]
    # Key được xếp mà KB chưa có entry: để tools/scan_context.py tìm chỗ thiếu; prompt không dùng
    kb_missing = [k for k in dict.fromkeys(keys) if k not in entries]

    # Glossary: đủ cho validator (lexicon), kèm gloss cho các thuật ngữ có trong context (prompt)
    glossary = load_glossary()
    mentioned = {f.get("star") for f in facts} | {m["rule_id"] for m in matches} | names
    mentioned |= {f[k] for f in facts if f["type"] == "destiny_base" for k in ("life_ruler", "body_ruler")}
    for f in facts:
        # malefic_convergence.stars là [{star, palace, branch}], các fact khác là [id]
        mentioned.update(s["star"] if isinstance(s, dict) else s for s in f.get("stars", []))
    center = chart["center"]
    age = center["view_year"] - center["lunar"]["y"] + 1
    return {
        "section": section,
        "focus": {"palace": focus_palace, "branch": focus, "borrowed_from": borrowed_from and borrowed_from["name"]},
        "chart_hash": chart_hash(chart),
        "versions": {"engine": chart["meta"]["engine_version"], "rules": rules["rules_version"], "kb": kb_version},
        "subject": {
            "gender": chart["meta"]["input"]["gender"],
            "age": age,
            "view_year": center["view_year"],
            "lunar_year": center["lunar"]["y"],
            "yin_yang": center["yin_yang"],
            "nayin": center["nayin"],
            "cuc": center["cuc"]["id"],
            "stem_branch_year": center["stem_branch"]["year"],
        },
        # Mốc hợp lệ cho validator (SPEC §7.5 mục 3)
        "limits": {
            "ages": [1, max(p["decade_start"] + 9 for p in chart["palaces"])],
            "years": [center["lunar"]["y"], center["lunar"]["y"] + max(p["decade_start"] + 9 for p in chart["palaces"])],
        },
        "facts": facts,
        "matches": matches,
        "kb": kb,
        "kb_missing": kb_missing,
        "verses": [v for b in branches if by_branch[b]["name"] in deep for v in match_verses(chart, by_branch[b]["name"])],
        "glossary": [g for g in glossary if g["id"] in mentioned],
        "lexicon": [
            {k: g[k] for k in ("id", "kind", "label", "aliases", "forbidden_literal")} for g in glossary
        ],
    }

