"""Context assembly cho luận giải AI (SPEC §7.2): Chart → facts + cách cục + KB + glossary theo section.

Section (SPEC §7.3): tong_quan · cung.<cung> · dai_han_hien_tai · luu_nien · luu_nguyet · chu_de.<chủ đề> · hoi.
Hỏi đáp (hoi): câu hỏi tự do của người xem, không biết trước chạm cung nào nên lấy cả lá số: sao, fact tổng hợp, cách cục,
tổ hợp, câu phú của 12 cung, hạn hiện tại, Lưu Tứ Hóa, lưu nguyệt; cung Mệnh đứng đầu.
Lưu nguyệt: 12 tháng âm lịch của năm xem (fact luu_nguyet), sao mọi cung kể cả sao lưu, hạn hiện tại, Lưu Tứ Hóa; không có fact
tổng hợp từng cung, không có câu phú; KB: hướng dẫn hạn, cung.* của 12 cung, han_sao.* của sao ở các cung tháng.
Chuyên đề (chu_de.*) gom nhiều cung: cung chính đứng đầu TOPICS, các cung còn lại luận liên kết; fact tổng hợp, cách cục,
tổ hợp, câu phú lấy cho mọi cung của chuyên đề; kèm fact hạn hiện tại để gắn chủ đề với giai đoạn.
KB không cắt theo ngân sách (để luận sâu), xếp theo thứ tự: chính tinh cung trọng tâm > tổ hợp sao tại cung > cách cục > Tứ Hóa >
chính tinh các cung tam phương > tổ hợp các cung tam phương > cung, sao chính > phụ tinh.
Phụ tinh xếp theo điểm vị trí (đồng cung 0, xung chiếu 1, tam hợp 2) + điểm nhóm; nhóm "khac" chỉ lấy khi đồng cung.
Câu phú (verses) chỉ có ở tong_quan và cung.<cung>: phú luận cung gốc, không luận hạn.
Hạn luận theo thứ tự lá số gốc → đại hạn → tiểu hạn: luu_nien mang cả fact đại hạn, chính tinh cung đại hạn, KB dai_han.<cung>
và Lưu Tứ Hóa năm xem (fact luu_tu_hoa + KB hoa_<x>.<cung>).
"""

import hashlib
import json

from tuvi_engine.facts import build_facts, shift, tam_phuong_branches
from tuvi_engine.kb import brightness_group, load_glossary, load_kb
from tuvi_engine.phu import match_phu
from tuvi_engine.rules import match_rules
from tuvi_engine.to_hop import match_to_hop

SECTIONS = ("tong_quan", "dai_han_hien_tai", "luu_nien", "luu_nguyet", "hoi")
PALACES = (
    "menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc",
    "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de",
)
HOA = ("hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky")
# Chuyên đề xuyên cung (cách các bài luận trả phí chia chương): cung chính trước, rồi các cung chức năng của chủ đề
TOPICS = {
    "su_nghiep_tai_chinh": ("quan_loc", "tai_bach", "menh", "thien_di", "no_boc"),
    "tinh_duyen_gia_dao": ("phu_the", "tu_tuc", "phuc_duc", "dien_trach", "menh"),
    "suc_khoe": ("tat_ach", "menh", "phuc_duc"),
}
# Thứ tự ưu tiên nhóm phụ tinh khi nạp KB; tu_hoa đã có KB riêng theo cung
PHU_GROUP_RANK = {"luc_sat": 0, "luc_cat": 0, "loc_ma": 0, "dao_hoa": 1, "hinh_hao": 1, "cat_phu": 2, "khac": 3}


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
    if section.startswith("chu_de."):
        by_name = {p["name"]: p["branch"] for p in chart["palaces"]}
        branches = [by_name[n] for n in TOPICS[section.removeprefix("chu_de.")]]
        return branches[0], branches
    if section == "hoi":
        return tb["cung_menh"], [shift(tb["cung_menh"], i) for i in range(12)]
    if section == "luu_nguyet":
        months = sorted((f for f in facts if f["type"] == "luu_nguyet"), key=lambda f: f["thang"])
        return months[0]["branch"], [m["branch"] for m in months]
    fid = "f.han.dai_han_hien_tai" if section == "dai_han_hien_tai" else "f.han.tieu_han"
    han = next((f for f in facts if f["id"] == fid), None)
    if han is None:
        raise ValueError("NO_DAI_HAN: Năm xem chưa vào đại hạn nào")
    branches = [han["branch"], *tam_phuong_branches(han["branch"])]
    # Lưu niên: thêm cung đại hạn (bối cảnh 10 năm) nếu chưa nằm trong tam phương tiểu hạn
    if section == "luu_nien":
        dai = next((f for f in facts if f["id"] == "f.han.dai_han_hien_tai"), None)
        if dai and dai["branch"] not in branches:
            branches.append(dai["branch"])
    return han["branch"], branches


def build_context(chart: dict, section: str) -> dict:
    if section not in SECTIONS and section.removeprefix("cung.") not in PALACES and section.removeprefix("chu_de.") not in TOPICS:
        raise ValueError(f"INVALID_SECTION: Section không hợp lệ: {section}")
    topic = section.startswith("chu_de.")
    nguyet = section == "luu_nguyet"
    hoi = section == "hoi"
    all_facts = build_facts(chart)["facts"]
    rules = match_rules(chart)
    by_branch = {p["branch"]: p for p in chart["palaces"]}
    focus, branches = _focus(chart, all_facts, section)
    focus_palace = by_branch[focus]["name"]
    names = {by_branch[b]["name"] for b in branches}
    # Cung được lấy fact tổng hợp, cách cục, câu phú: chuyên đề lấy mọi cung của nó, section khác chỉ cung trọng tâm
    deep = names if topic or hoi else set() if nguyet else {focus_palace}
    luu = section in ("luu_nien", "luu_nguyet", "hoi")

    def keep(f: dict) -> bool:
        if f["type"] == "star_in_palace":
            return f["palace"] in names and (not f["luu"] or luu)
        if f["type"] in ("tam_phuong", "sat_tinh_hoi", "giap_cung", "vcd", "tuan_triet", "phu_tinh"):
            return f["palace"] in deep or (f["type"] == "tuan_triet" and f["palace"] in names)
        if f["type"] == "han":
            # Đại hạn: chỉ fact đại hạn. Lưu niên, chuyên đề: cả đại hạn (bối cảnh) lẫn tiểu hạn.
            return luu or topic or (section == "dai_han_hien_tai" and f["id"] == "f.han.dai_han_hien_tai")
        if f["type"] in ("luu_tu_hoa", "luu_nguyet"):
            return luu and (f["type"] == "luu_tu_hoa" or nguyet or hoi)
        if f["type"] == "dai_han":  # bản đồ 12 chặng: tổng quan và hỏi đáp
            return section == "tong_quan" or hoi
        return f["type"] in ("tu_hoa", "than_cu")

    facts = [f for f in all_facts if keep(f)]
    # Lưu niên: thêm sao lưu ở mọi cung (Lưu Thái Tuế, Lưu Lộc Tồn, Lưu Tứ Hóa…)
    if luu:
        facts += [f for f in all_facts if f["type"] == "star_in_palace" and f["luu"] and f not in facts]
    matches = [m for m in rules["matches"] if m["palace"] in deep]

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
    # Tổ hợp sao tại cung (to_hop): luận cung gốc, như câu phú
    if section not in ("dai_han_hien_tai", "luu_nien", "luu_nguyet"):
        keys += match_to_hop(chart, focus_palace)
    for m in matches:
        keys += [m["name_key"], *(e["note_key"] for e in m["effects"])]
    for f in facts:
        if f["type"] == "tu_hoa" and f["palace"] in names:
            keys.append(f"{f['hoa']}.{f['palace']}")
    # Lưu Tứ Hóa nhập cung nào thì nạp KB Hóa đó theo cung (cùng nghĩa, prompt nói rõ là Hóa của năm)
    keys += [f"{f['hoa']}.{f['palace']}" for f in facts if f["type"] == "luu_tu_hoa"]
    # Chính tinh các cung tam phương (và cung Thân ở tong_quan) trong đúng cung của nó: cho thấy cung trọng tâm được hỗ trợ ra sao
    for b in branches[1:]:
        p = by_branch[b]
        keys += [f"{s['id']}.{p['name']}.{brightness_group(s['brightness'])}"
                 for s in p["stars"] if s["kind"] == "chinh" and not s.get("luu") and s.get("brightness")]
    # Tổ hợp sao của các cung đó: liên kết cung trọng tâm với cung hội chiếu (đuôi key là cung của tổ hợp)
    if section not in ("dai_han_hien_tai", "luu_nien", "luu_nguyet"):
        for b in branches[1:]:
            keys += match_to_hop(chart, by_branch[b]["name"])
    if section == "dai_han_hien_tai":
        keys += [f"dai_han.{focus_palace}", "han.huong_dan"]
    if section == "luu_nien" or hoi:
        tieu = next(f for f in facts if f["id"] == "f.han.tieu_han")
        keys += [f"tieu_han.{tieu['palace']}", "han.huong_dan"]
        dai = next((f for f in facts if f["id"] == "f.han.dai_han_hien_tai"), None)
        if dai:
            keys.append(f"dai_han.{dai['palace']}")
    if section in ("dai_han_hien_tai", "luu_nien"):
        # Sao vào hạn (bài nhập hạn ca): chính tinh trước, rồi sao khác ở cung hạn
        keys += [f"han_sao.{s['id']}" for s in (*focus_stars, *by_branch[focus]["stars"]) if not s.get("luu")]
    if nguyet:
        # Mỗi tháng một cung: hướng dẫn hạn, ý nghĩa 12 cung theo thứ tự tháng, sao vào hạn của sao ở các cung đó
        keys += ["han.huong_dan", *(f"cung.{by_branch[b]['name']}" for b in branches)]
        keys += [f"han_sao.{s['id']}" for b in branches for s in by_branch[b]["stars"] if not s.get("luu")]
    else:
        keys += [f"cung.{focus_palace}", *(f"sao.{s['id']}" for s in focus_stars)]
    if topic or hoi:
        keys += [f"cung.{by_branch[b]['name']}" for b in branches[1:]]
    # KB thông lệ: nghề nghiệp theo chính tinh tam hợp Mệnh–Tài–Quan; vùng cơ thể theo mọi sao ở Tật Ách
    if focus_palace == "quan_loc" and not nguyet:
        tam_hop = [focus, *tam_phuong_branches(focus)[:2]]
        keys += [f"nghe.{s['id']}" for b in tam_hop for s in by_branch[b]["stars"] if s["kind"] == "chinh" and not s.get("luu")]
    if focus_palace == "tat_ach" and not nguyet:
        keys += [f"than_the.{s['id']}" for s in (*focus_stars, *by_branch[focus]["stars"]) if not s.get("luu")]
    # Phụ tinh: đồng cung (0) > xung chiếu (1) > tam hợp (2). Chuyên đề, hỏi đáp: phụ tinh đồng cung của mọi cung liên quan
    # cũng tính là 0 (bài luận sẽ nhắc tới chúng, cần KB); nhóm "khac" chỉ lấy ở cung trọng tâm và các cung chuyên đề.
    position = {focus: 0, tam_phuong_branches(focus)[2]: 1, tam_phuong_branches(focus)[0]: 2, tam_phuong_branches(focus)[1]: 2}
    if topic or hoi:
        position.update(dict.fromkeys(branches, 0))
    phu = sorted(
        (
            (pos + PHU_GROUP_RANK[f["group"]], pos, f["star"])
            for f in facts
            if f["type"] == "star_in_palace" and not f["luu"] and f["group"] not in ("chinh", "tu_hoa")
            and (pos := position.get(f["branch"])) is not None
            and (f["group"] != "khac" or f["branch"] == focus or (topic and pos == 0))
        )
    )
    if not nguyet:
        keys += [f"sao.{star}" for _, _, star in phu]
    if luu:
        # Sao lưu niên (Lưu Thái Tuế, Lộc Tồn, Kình Đà, Thiên Mã, Tang Hổ, Khốc Hư): KB chung của sao, bài luận hạn sẽ dẫn tới
        keys += [f"sao.{f['star']}" for f in facts if f["type"] == "star_in_palace" and f["luu"]]

    kb = [{"key": k, "body": entries[k]["body"]} for k in dict.fromkeys(keys) if k in entries]
    # Key được xếp mà KB chưa có entry: để tools/scan_context.py tìm chỗ thiếu; prompt không dùng
    kb_missing = [k for k in dict.fromkeys(keys) if k not in entries]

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
        "kb_missing": kb_missing,
        "verses": [v for b in branches if by_branch[b]["name"] in deep for v in match_phu(chart, by_branch[b]["name"])],
        "glossary": [g for g in glossary if g["id"] in mentioned],
        "lexicon": [
            {k: g[k] for k in ("id", "kind", "label", "aliases", "forbidden_literal")} for g in glossary
        ],
    }

