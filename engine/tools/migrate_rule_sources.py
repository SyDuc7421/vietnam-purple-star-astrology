"""Chạy một lần (2026-12-18): rút nguồn trong `definition` của rule thành trường `sources` có cấu trúc.

    uv run python tools/migrate_rule_sources.py

- Mọi `tr.N` (kể cả `tr.31, 68, 108`, `tr.25–26`) thành mục `quanshu_vi`, giữ thứ tự, bỏ trùng.
- Vế câu có "thông lệ" thành mục `convention`, vế có "diễn giải" thành `inference` (note = nguyên vế câu),
  trừ vế bác bỏ bắt đầu bằng "Không". Heuristic: các đợt đối chiếu Hán văn (plan Task 7) rà lại từng mục.
Chèn khối `sources:` ngay trước dòng `scope:`; không sửa `definition`. Rule đã có `sources` thì bỏ qua.
"""

import re
from pathlib import Path

import yaml

RULES = Path(__file__).resolve().parents[1] / "src" / "tuvi_engine" / "rules"
PAGES = re.compile(r"tr\.\s?(\d+(?:[–-]\d+)?(?:\s*,\s*\d+(?:[–-]\d+)?)*)")


def pages(text: str) -> list[str]:
    out = []
    for group in PAGES.findall(text):
        for p in re.split(r"\s*,\s*", group):
            loc = "tr." + p.replace("-", "–")
            if loc not in out:
                out.append(loc)
    return out


def clauses(text: str, word: str) -> list[str]:
    parts = re.split(r"(?<=[.;])\s+|\s*;\s*", text)
    # vế bác bỏ ("Không thêm vế … của thông lệ") không phải nguồn
    return [p.strip().rstrip(".;") for p in parts if word in p.lower() and not p.lstrip().startswith("Không")]


def sources(definition: str) -> list[dict]:
    out = [{"work": "quanshu_vi", "loc": loc} for loc in pages(definition)]
    out += [{"work": "convention", "note": c} for c in clauses(definition, "thông lệ")]
    out += [{"work": "inference", "note": c} for c in clauses(definition, "diễn giải")]
    return out


def main() -> None:
    for path in sorted(RULES.glob("*.yaml")):
        text = path.read_text("utf-8")
        rule = yaml.safe_load(text)
        if "sources" in rule:
            continue
        items = sources(rule.get("definition", ""))
        if not items:
            print(f"{path.name}: không rút được nguồn, cần điền tay")
            continue
        block = "sources:\n" + "".join(
            "- " + yaml.safe_dump(s, allow_unicode=True, default_flow_style=True, sort_keys=False, width=100000).strip() + "\n"
            for s in items
        )
        new, n = re.subn(r"^scope:", block + "scope:", text, count=1, flags=re.M)
        assert n == 1, path.name
        path.write_text(new, "utf-8")


if __name__ == "__main__":
    main()
