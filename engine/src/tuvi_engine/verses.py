"""[6] phu: câu phú cổ thư khớp với lá số, dùng cho mục "Cổ thư luận" của luận giải (SPEC §7.1).

Nội dung ở <kb>/phu/*.yaml, mỗi file một danh sách câu:
  id, text (nguyên văn Hán Việt), source, scope (cung xét), when (DSL của rules.py), gloss, status, tests.
  Thêm đúng một trong: zh (dòng Hán gốc trong docs/classics, kiểm bằng classics.find) hoặc zh_missing (lý do).
Chỉ chép câu Hán Việt (cổ văn); lời dịch, bình chú của bản dịch có bản quyền thì không chép, `gloss` tự biên soạn.
"""

from functools import cache

import yaml

from tuvi_engine.kb import kb_dir
from tuvi_engine.rules import Context, evaluate

REQUIRED = {"id", "text", "source", "scope", "when", "gloss", "status", "tests"}


def _validate(verse: dict, source: str) -> dict:
    missing = REQUIRED - verse.keys()
    if missing:
        raise ValueError(f"{source}: {verse.get('id')} thiếu {sorted(missing)}")
    if verse["status"] not in ("draft", "agent_reviewed", "expert_reviewed"):
        raise ValueError(f"{source}: {verse['id']} status không hợp lệ")
    if {t["expect"] for t in verse["tests"]} != {True, False}:
        raise ValueError(f"{source}: {verse['id']} cần ≥ 1 test dương và ≥ 1 test âm")
    return verse


@cache
def load_verses() -> tuple[dict, ...]:
    verses, ids = [], set()
    for path in sorted((kb_dir() / "verses").glob("*.yaml")):
        for v in yaml.safe_load(path.read_text("utf-8")):
            _validate(v, path.name)
            if v["id"] in ids:
                raise ValueError(f"{path.name}: id trùng {v['id']}")
            ids.add(v["id"])
            verses.append(v)
    return tuple(verses)


def verse_matches(verse: dict, chart: dict, branch: str) -> bool:
    return evaluate(verse["when"], Context(chart, branch))[0]


def match_verses(chart: dict, palace: str) -> list[dict]:
    """Câu phú có scope = cung `palace` và điều kiện đúng tại cung đó."""
    branch = next(p["branch"] for p in chart["palaces"] if p["name"] == palace)
    return [
        {k: v[k] for k in ("id", "text", "source", "gloss")}
        for v in load_verses()
        if v["scope"] == palace and verse_matches(v, chart, branch)
    ]
