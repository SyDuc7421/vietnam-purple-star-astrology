"""[4] rules: YAML rule DSL → cách cục khớp (SPEC §6.2).

Mỗi điều kiện là một dict một khóa. Primitive:
  palace_has: sao | [sao]          palace_has_all: [sao]      palace_has_any: [sao]
  trine_has_all: [sao]             trine_has_any: [sao]       opposite_has_any: [sao]
  flank: [a, b]                    branch_in: [chi]           no_main_star: bool
  is_body: bool                    void: any|tuan|triet
  void_on: sao                     # cung có sao (trong tam phương) bị Tuần hoặc Triệt
  brightness_in: {star, levels: [M,V,D,B,H], where: palace|trine}
  star_at: {star, branch_in: [chi]}
  one_per_palace: {stars: [...], palaces: trine|adjacent}   # mỗi sao một cung, phủ đủ Mệnh–Quan–Tài hoặc Huynh–Mệnh–Phụ
  same_palace: {star, with_any: [...]}                  # star đồng cung với một trong with_any, trong tam phương
  count_at_least: {stars: [...], min: n, where: palace|trine}   # có ≥ n sao trong danh sách
  transforms: {transformation, star, where: palace|trine}          # Hóa này đúng là Hóa của sao gốc `star`
  in_palace: {palace, when: đk}                         # xét `when` tại cung khác (liên kết giữa các cung)
  six_harmony: đk                  # xét đk tại cung lục hợp (Tý–Sửu, Dần–Hợi, Mão–Tuất, Thìn–Dậu, Tỵ–Thân, Ngọ–Mùi)
  year_stem_in: [can]              # can năm sinh (giap, at, … quy)
  birth_hour_in: [chi]             # chi giờ sinh
  gender: male|female              # giới tính người xem (nam mệnh, nữ mệnh)
  life_stage_in: {stages: [...], star?}   # vòng Tràng Sinh của cung đang xét; có `star` thì xét cung chứa sao đó (trong tam phương)
  all: [đk]   any: [đk]   not: đk
Chỉ xét sao gốc (bỏ sao lưu niên). Mỗi điều kiện trả (đúng/sai, fact id làm căn cứ).
"""

import hashlib
import re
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
        self.center = chart["center"]
        self.branch = branch
        self.palace = self.by_branch[branch]
        self.trine = [branch, _shift(branch, 4), _shift(branch, 8), _shift(branch, 6)]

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
    if op in ("trine_has_all", "trine_has_any"):
        ok, ev = _has(ctx, arg, ctx.trine, op.endswith("all"))
        return ok, (ev | {f"f.{p}.trine"}) if ok else set()
    if op == "opposite_has_any":
        return _has(ctx, arg, [ctx.trine[3]], False)
    if op == "flank":
        a, b = arg
        left, right = ctx.stars(_shift(ctx.branch, -1)), ctx.stars(_shift(ctx.branch, 1))
        ok = (a in left and b in right) or (b in left and a in right)
        return ok, {f"f.{p}.flank"} if ok else set()
    if op == "branch_in":
        return ctx.branch in arg, set()
    if op == "no_main_star":
        empty = not any(s["kind"] == "main" for s in ctx.palace["stars"])
        return empty == arg, {f"f.{p}.no_main_star"} if empty and arg else set()
    if op == "is_body":
        ok = (ctx.center["body_branch"] == ctx.branch) == arg
        return ok, {"f.body_palace"} if ok and arg else set()
    if op == "void":
        kinds = ["tuan", "triet"] if arg == "any" else [arg]
        hit = [k for k in kinds if ctx.branch in ctx.center[k]]
        return bool(hit), {f"f.{p}.{k}" for k in hit}
    if op == "void_on":
        hit = [(b, k) for b in ctx.find(arg, ctx.trine) for k in ("tuan", "triet") if b in ctx.center[k]]
        return bool(hit), {f"f.{ctx.name(b)}.{k}" for b, k in hit} | {ctx.fid(b, arg) for b, _ in hit}
    if op == "brightness_in":
        where = here if arg.get("where", "palace") == "palace" else ctx.trine
        bs = [b for b in ctx.find(arg["star"], where) if ctx.stars(b)[arg["star"]].get("brightness") in arg["levels"]]
        return bool(bs), {ctx.fid(b, arg["star"]) for b in bs}
    if op == "star_at":
        bs = ctx.find(arg["star"], arg["branch_in"])
        return bool(bs), {ctx.fid(b, arg["star"]) for b in bs}
    if op == "one_per_palace":
        # mỗi sao một cung, phủ đủ ba cung: trine = Mệnh, Quan, Tài · adjacent = Huynh Đệ, Mệnh, Phụ Mẫu
        b = ctx.branch
        group = [b, _shift(b, 4), _shift(b, 8)] if arg["palaces"] == "trine" else [_shift(b, -1), b, _shift(b, 1)]
        found = {s: ctx.find(s, group) for s in arg["stars"]}
        ok = all(len(bs) == 1 for bs in found.values()) and {bs[0] for bs in found.values() if bs} == set(group)
        return ok, {ctx.fid(bs[0], s) for s, bs in found.items()} if ok else set()
    if op == "same_palace":
        bs = [x for x in ctx.find(arg["star"], ctx.trine) if set(arg["with_any"]) & ctx.stars(x).keys()]
        return bool(bs), {ctx.fid(x, arg["star"]) for x in bs}
    if op == "count_at_least":
        where = here if arg.get("where", "palace") == "palace" else ctx.trine
        found = [(b, s) for s in arg["stars"] for b in ctx.find(s, where)]
        ok = len(found) >= arg["min"]
        return ok, {ctx.fid(b, s) for b, s in found} if ok else set()
    if op == "transforms":
        where = here if arg.get("where", "palace") == "palace" else ctx.trine
        bs = [b for b in ctx.find(arg["transformation"], where) if ctx.stars(b)[arg["transformation"]].get("transforms") == arg["star"]]
        return bool(bs), {ctx.fid(b, arg["transformation"]) for b in bs}
    if op == "in_palace":
        other = next(b for b, p in ctx.by_branch.items() if p["name"] == arg["palace"])
        return evaluate(arg["when"], Context(ctx.chart, other))
    if op == "six_harmony":
        return evaluate(arg, Context(ctx.chart, BRANCHES[(1 - BRANCHES.index(ctx.branch)) % 12]))
    if op == "year_stem_in":
        return ctx.center["stem_branch"]["year"].split("_")[0] in arg, set()
    if op == "gender":
        if arg not in ("male", "female"):
            raise ValueError(f"gender phải là male|female: {arg}")
        return ctx.chart["meta"]["input"]["gender"] == arg, set()
    if op == "birth_hour_in":
        return ctx.center["stem_branch"]["hour"].split("_")[1] in arg, set()
    if op == "life_stage_in":
        bs = ctx.find(arg["star"], ctx.trine) if "star" in arg else here
        return any(ctx.by_branch[b].get("life_stage") in arg["stages"] for b in bs), set()
    if op in ("all", "any"):
        results = [evaluate(c, ctx) for c in arg]
        ok = all(r[0] for r in results) if op == "all" else any(r[0] for r in results)
        return ok, set().union(*(r[1] for r in results if r[0])) if ok else set()
    if op == "not":
        return not evaluate(arg, ctx)[0], set()
    raise ValueError(f"Primitive không hỗ trợ: {op}")


REQUIRED = {"id", "name_key", "scope", "when", "status", "tests"}
# Nguồn của rule (docs/decisions/013-nguon-rule.md): trường bắt buộc theo loại `work`
SOURCE_WORKS = {"quanshu_vi", "quanshu_zh", "convention", "inference"}
_SOURCE_FIELDS = {"quanshu_vi": ("loc",), "quanshu_zh": ("quote_zh", "loc"), "convention": ("note",), "inference": ("note",)}


def validate_sources(sources: list[dict]) -> None:
    """Kiểm cấu trúc `sources`. Trích dẫn Hán có thật trong corpus hay không do test kiểm (classics.find),
    để engine chạy được cả khi không kèm docs/classics."""
    if not sources:
        raise ValueError("sources rỗng")
    for s in sources:
        work = s.get("work")
        if work not in SOURCE_WORKS:
            raise ValueError(f"sources: work không hợp lệ: {work}")
        for field in _SOURCE_FIELDS[work]:
            if not str(s.get(field, "")).strip():
                raise ValueError(f"sources: {work} thiếu {field}")
        if work == "quanshu_vi" and not re.fullmatch(r"tr\.\d+(–\d+)?", s["loc"]):
            raise ValueError(f"sources: loc phải dạng tr.N hoặc tr.N–M: {s['loc']}")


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
        if m["effect"] not in ("raise", "lower"):
            raise ValueError(f"{source}: effect phải là raise|lower")
    if "sources" in rule:
        try:
            validate_sources(rule["sources"])
        except ValueError as e:
            raise ValueError(f"{source}: {e}") from None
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
