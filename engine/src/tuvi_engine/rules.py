"""[4] rules: YAML rule DSL → cách cục khớp (SPEC §6.2).

Mỗi điều kiện là một dict một khóa. Primitive:
  palace_has: sao | [sao]          palace_has_all: [sao]      palace_has_any: [sao]
  tam_phuong_has_all: [sao]        tam_phuong_has_any: [sao]  doi_cung_has_any: [sao]
  giap: [a, b]                     branch_in: [chi]           is_vcd: bool
  is_body: bool                    tuan_triet: any|tuan|triet
  tuan_triet_on: sao               # cung có sao (trong tam phương) bị Tuần hoặc Triệt
  brightness_in: {star, levels: [M,V,D,B,H], where: palace|tam_phuong}
  star_at: {star, branch_in: [chi]}
  moi_cung_mot: {stars: [...], cung: tam_hop|lien_ke}   # mỗi sao một cung, phủ đủ Mệnh–Quan–Tài hoặc Huynh–Mệnh–Phụ
  dong_cung: {star, with_any: [...]}                    # star đồng cung với một trong with_any, trong tam phương
  count_at_least: {stars: [...], min: n, where: palace|tam_phuong}   # có ≥ n sao trong danh sách
  transforms: {hoa, star, where: palace|tam_phuong}         # Hóa này đúng là Hóa của sao gốc `star`
  o_cung: {cung, when: đk}                              # xét `when` tại cung khác (liên kết giữa các cung)
  all: [đk]   any: [đk]   not: đk
Chỉ xét sao gốc (bỏ sao lưu niên). Mỗi điều kiện trả (đúng/sai, fact id làm căn cứ).
"""

import hashlib
from functools import cache
from importlib.resources import files

import yaml

from tuvi_engine.chart import BRANCHES

Result = tuple[bool, set[str]]
LEVELS = {"M", "V", "D", "B", "H"}


def _shift(branch: str, n: int) -> str:
    return BRANCHES[(BRANCHES.index(branch) + n) % 12]


class Context:
    def __init__(self, chart: dict, branch: str):
        self.chart = chart
        self.by_branch = {p["branch"]: p for p in chart["palaces"]}
        self.tb = chart["center"]
        self.branch = branch
        self.palace = self.by_branch[branch]
        self.tam_phuong = [branch, _shift(branch, 4), _shift(branch, 8), _shift(branch, 6)]

    def name(self, b: str) -> str:
        return self.by_branch[b]["name"]

    def stars(self, b: str) -> dict[str, dict]:
        return {s["id"]: s for s in self.by_branch[b]["stars"] if not s.get("flowing")}

    def find(self, star: str, branches: list[str]) -> list[str]:
        return [b for b in branches if star in self.stars(b)]

    def fid(self, b: str, star: str) -> str:
        return f"f.{self.name(b)}.{star}"


def _as_list(v) -> list:
    return v if isinstance(v, list) else [v]


def _has(ctx: Context, stars: list[str], branches: list[str], need_all: bool) -> Result:
    found = {s: ctx.find(s, branches) for s in stars}
    ok = all(found.values()) if need_all else any(found.values())
    ev = {ctx.fid(b, s) for s, bs in found.items() for b in bs} if ok else set()
    return ok, ev


def evaluate(cond: dict, ctx: Context) -> Result:
    if len(cond) != 1:
        raise ValueError(f"Điều kiện phải có đúng một khóa: {cond}")
    (op, arg), = cond.items()
    here = [ctx.branch]
    p = ctx.name(ctx.branch)

    if op in ("palace_has", "palace_has_all"):
        return _has(ctx, _as_list(arg), here, True)
    if op == "palace_has_any":
        return _has(ctx, arg, here, False)
    if op in ("tam_phuong_has_all", "tam_phuong_has_any"):
        ok, ev = _has(ctx, arg, ctx.tam_phuong, op.endswith("all"))
        return ok, (ev | {f"f.{p}.trine"}) if ok else set()
    if op == "doi_cung_has_any":
        return _has(ctx, arg, [ctx.tam_phuong[3]], False)
    if op == "giap":
        a, b = arg
        left, right = ctx.stars(_shift(ctx.branch, -1)), ctx.stars(_shift(ctx.branch, 1))
        ok = (a in left and b in right) or (b in left and a in right)
        return ok, {f"f.{p}.flank"} if ok else set()
    if op == "branch_in":
        return ctx.branch in arg, set()
    if op == "is_vcd":
        vcd = not any(s["kind"] == "main" for s in ctx.palace["stars"])
        return vcd == arg, {f"f.{p}.no_main_star"} if vcd and arg else set()
    if op == "is_body":
        ok = (ctx.tb["body_branch"] == ctx.branch) == arg
        return ok, {"f.body_palace"} if ok and arg else set()
    if op == "tuan_triet":
        kinds = ["tuan", "triet"] if arg == "any" else [arg]
        hit = [k for k in kinds if ctx.branch in ctx.tb[k]]
        return bool(hit), {f"f.{p}.{k}" for k in hit}
    if op == "tuan_triet_on":
        hit = [(b, k) for b in ctx.find(arg, ctx.tam_phuong) for k in ("tuan", "triet") if b in ctx.tb[k]]
        return bool(hit), {f"f.{ctx.name(b)}.{k}" for b, k in hit} | {ctx.fid(b, arg) for b, _ in hit}
    if op == "brightness_in":
        where = here if arg.get("where", "palace") == "palace" else ctx.tam_phuong
        bs = [b for b in ctx.find(arg["star"], where) if ctx.stars(b)[arg["star"]].get("brightness") in arg["levels"]]
        return bool(bs), {ctx.fid(b, arg["star"]) for b in bs}
    if op == "star_at":
        bs = ctx.find(arg["star"], arg["branch_in"])
        return bool(bs), {ctx.fid(b, arg["star"]) for b in bs}
    if op == "moi_cung_mot":
        # mỗi sao một cung, phủ đủ ba cung: tam_hop = Mệnh, Quan, Tài · lien_ke = Huynh Đệ, Mệnh, Phụ Mẫu
        b = ctx.branch
        cung = [b, _shift(b, 4), _shift(b, 8)] if arg["cung"] == "tam_hop" else [_shift(b, -1), b, _shift(b, 1)]
        found = {s: ctx.find(s, cung) for s in arg["stars"]}
        ok = all(len(bs) == 1 for bs in found.values()) and {bs[0] for bs in found.values() if bs} == set(cung)
        return ok, {ctx.fid(bs[0], s) for s, bs in found.items()} if ok else set()
    if op == "dong_cung":
        bs = [x for x in ctx.find(arg["star"], ctx.tam_phuong) if set(arg["with_any"]) & ctx.stars(x).keys()]
        return bool(bs), {ctx.fid(x, arg["star"]) for x in bs}
    if op == "count_at_least":
        where = here if arg.get("where", "palace") == "palace" else ctx.tam_phuong
        found = [(b, s) for s in arg["stars"] for b in ctx.find(s, where)]
        ok = len(found) >= arg["min"]
        return ok, {ctx.fid(b, s) for b, s in found} if ok else set()
    if op == "transforms":
        where = here if arg.get("where", "palace") == "palace" else ctx.tam_phuong
        bs = [b for b in ctx.find(arg["hoa"], where) if ctx.stars(b)[arg["hoa"]].get("transforms") == arg["star"]]
        return bool(bs), {ctx.fid(b, arg["hoa"]) for b in bs}
    if op == "o_cung":
        other = next(b for b, p in ctx.by_branch.items() if p["name"] == arg["cung"])
        return evaluate(arg["when"], Context(ctx.chart, other))
    if op in ("all", "any"):
        results = [evaluate(c, ctx) for c in arg]
        ok = all(r[0] for r in results) if op == "all" else any(r[0] for r in results)
        return ok, set().union(*(r[1] for r in results if r[0])) if ok else set()
    if op == "not":
        return not evaluate(arg, ctx)[0], set()
    raise ValueError(f"Primitive không hỗ trợ: {op}")


REQUIRED = {"id", "name_key", "scope", "when", "status", "tests"}


def _validate(rule: dict, source: str) -> dict:
    missing = REQUIRED - rule.keys()
    if missing:
        raise ValueError(f"{source}: thiếu {sorted(missing)}")
    if rule["status"] not in ("draft", "agent_reviewed", "expert_reviewed"):
        raise ValueError(f"{source}: status không hợp lệ")
    expects = {t["expect"] for t in rule["tests"]}
    if expects != {True, False}:
        raise ValueError(f"{source}: cần ≥ 1 test dương và ≥ 1 test âm (SPEC §10.2)")
    for m in rule.get("modifiers", []):
        if m["effect"] not in ("tang", "giam"):
            raise ValueError(f"{source}: effect phải là tang|giam")
    return rule


@cache
def load_rules() -> tuple[tuple[dict, ...], str]:
    """(rules, rules_version). rules_version = hash nội dung các file rule."""
    folder = files("tuvi_engine").joinpath("rules")
    paths = sorted((p for p in folder.iterdir() if p.name.endswith(".yaml")), key=lambda p: p.name)
    digest = hashlib.sha256()
    rules = []
    for path in paths:
        text = path.read_text("utf-8")
        digest.update(path.name.encode() + b"\0" + text.encode())
        rules.append(_validate(yaml.safe_load(text), path.name))
    return tuple(rules), digest.hexdigest()[:12]


def match_rule(rule: dict, chart: dict) -> list[dict]:
    scope = rule["scope"]
    branches = [p["branch"] for p in chart["palaces"] if scope == "any" or p["name"] == scope]
    matches = []
    for b in branches:
        ctx = Context(chart, b)
        ok, evidence = evaluate(rule["when"], ctx)
        if not ok:
            continue
        effects = []
        for m in rule.get("modifiers", []):
            hit, ev = evaluate(m["if"], ctx)
            if hit:
                effects.append({"effect": m["effect"], "note_key": m["note_key"]})
                evidence |= ev
        for t in rule.get("evidence", []):
            evidence.add(f"f.{ctx.name(b)}.{t}")
        matches.append(
            {
                "rule_id": rule["id"],
                "name_key": rule["name_key"],
                "palace": ctx.name(b),
                "branch": b,
                "effects": effects,
                "evidence_fact_ids": sorted(evidence),
                "status": rule["status"],
            }
        )
    return matches


def match_rules(chart: dict) -> dict:
    rules, version = load_rules()
    return {"rules_version": version, "matches": [m for r in rules for m in match_rule(r, chart)]}
