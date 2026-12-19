"""Context assembly cho luận giải AI (SPEC §7.2): Chart → facts + cách cục + KB + glossary theo section.

Section (SPEC §7.3): overview · palace.<cung> · current_decade · yearly · monthly · topic.<chủ đề> · ask.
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
TOPICS = {
    "career_finance": ("quan_loc", "tai_bach", "menh", "thien_di", "no_boc"),
    "love_family": ("phu_the", "tu_tuc", "phuc_duc", "dien_trach", "menh"),
    "health": ("tat_ach", "menh", "phuc_duc"),
}
MINOR_GROUP_RANK = {"six_malefic": 0, "six_auspicious": 0, "loc_ma": 0, "romance": 1, "punishment": 1, "minor_auspicious": 2, "other": 3}


def chart_hash(chart: dict) -> str:
    canonical = json.dumps(chart, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(canonical.encode()).hexdigest()


def _focus(chart: dict, facts: list[dict], section: str) -> tuple[str, list[str]]:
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
    deep = names if topic or ask else set() if monthly else {focus_palace}
    flowing = section in ("yearly", "monthly", "ask")

    def keep(f: dict) -> bool:
        if f["type"] == "star_in_palace":
            return f["palace"] in names and (not f["flowing"] or flowing)
        if f["type"] in ("trine", "malefic_convergence", "flanking", "no_main_star", "voids", "minor_stars"):
            return f["palace"] in deep or (f["type"] == "voids" and f["palace"] in names)
        if f["type"] == "period":
            return flowing or topic or (section == "current_decade" and f["id"] == "f.period.current_decade")
        if f["type"] in ("yearly_transformation", "monthly"):
            return flowing and (f["type"] == "yearly_transformation" or monthly or ask)
        if f["type"] in ("decade", "destiny_base"):
            return section == "overview" or ask
        return f["type"] in ("transformation", "body_palace")

    facts = [f for f in all_facts if keep(f)]
    if flowing:
        facts += [f for f in all_facts if f["type"] == "star_in_palace" and f["flowing"] and f not in facts]
    matches = [m for m in rules["matches"] if m["palace"] in deep]

    entries, kb_version = load_kb()
    keys: list[str] = []
    focus_stars = [s for s in by_branch[focus]["stars"] if s["kind"] == "main" and not s.get("flowing")]
    borrowed_from = None
    if not focus_stars:
        borrowed_from = by_branch[trine_branches(focus)[2]]
        focus_stars = [s for s in borrowed_from["stars"] if s["kind"] == "main"]
    for s in focus_stars:
        if s.get("brightness"):
            keys.append(f"{s['id']}.{focus_palace}.{brightness_group(s['brightness'])}")
    if section not in ("current_decade", "yearly", "monthly"):
        keys += match_combos(chart, focus_palace)
    for m in matches:
        keys += [m["name_key"], *(e["note_key"] for e in m["effects"])]
    for f in facts:
        if f["type"] == "transformation" and f["palace"] in names:
            keys.append(f"{f['transformation']}.{f['palace']}")
    keys += [f"{f['transformation']}.{f['palace']}" for f in facts if f["type"] == "yearly_transformation"]
    for b in branches[1:]:
        p = by_branch[b]
        keys += [f"{s['id']}.{p['name']}.{brightness_group(s['brightness'])}"
                 for s in p["stars"] if s["kind"] == "main" and not s.get("flowing") and s.get("brightness")]
    if section not in ("current_decade", "yearly", "monthly"):
        for b in branches[1:]:
            keys += match_combos(chart, by_branch[b]["name"])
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
        keys += [f"period_star.{s['id']}" for s in (*focus_stars, *by_branch[focus]["stars"]) if not s.get("flowing")]
    if monthly:
        keys += ["period.guide", *(f"palace.{by_branch[b]['name']}" for b in branches)]
        keys += [f"period_star.{s['id']}" for b in branches for s in by_branch[b]["stars"] if not s.get("flowing")]
    else:
        keys += [f"palace.{focus_palace}", *(f"star.{s['id']}" for s in focus_stars)]
    if topic or ask:
        keys += [f"palace.{by_branch[b]['name']}" for b in branches[1:]]
    if focus_palace == "quan_loc" and not monthly:
        trine_palaces = [focus, *trine_branches(focus)[:2]]
        keys += [f"career.{s['id']}" for b in trine_palaces for s in by_branch[b]["stars"] if s["kind"] == "main" and not s.get("flowing")]
    if focus_palace == "tat_ach" and not monthly:
        keys += [f"body.{s['id']}" for s in (*focus_stars, *by_branch[focus]["stars"]) if not s.get("flowing")]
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
        keys += [f"star.{f['star']}" for f in facts if f["type"] == "star_in_palace" and f["flowing"]]

    served = [f"star.{k.removeprefix('period_star.')}" if k.startswith("period_star.") and k not in entries else k for k in keys]
    kb = [{"key": k, "body": entries[k]["body"]} for k in dict.fromkeys(served) if k in entries]
    kb_missing = [k for k in dict.fromkeys(keys) if k not in entries]

    glossary = load_glossary()
    mentioned = {f.get("star") for f in facts} | {m["rule_id"] for m in matches} | names
    mentioned |= {f[k] for f in facts if f["type"] == "destiny_base" for k in ("life_ruler", "body_ruler")}
    for f in facts:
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

