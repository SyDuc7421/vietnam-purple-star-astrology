"""Danh mục cách cục trong repo Renhuai123/ziwei-doushu (MIT) để tìm cách còn thiếu rule.

    uv run python tools/pattern_catalog.py > catalog.json

Chỉ rút tên (`name`), nguồn (`source`) của mỗi cách trong lib/ziwei/patterns*.ts và
đánh dấu tên có trong Hán văn 全書 (`classics.find`). Không lưu code của repo kia vào project.
"""

import json
import re
import urllib.request

from tuvi_engine.classics import find

BASE = "https://raw.githubusercontent.com/Renhuai123/ziwei-doushu/main/lib/ziwei/"
FILES = ["patterns.ts", "patterns-dingfu.ts", "patterns-dinggui.ts", "patterns-dingpin.ts", "patterns-dingza.ts"]
FIELD = re.compile(r"\b(name|source):\s*'([^']*)'")


def entries(source_text: str) -> list[dict]:
    """Mỗi `name: …` mở một mục; `source` gặp sau đó (trước name kế) thuộc mục đó."""
    out = []
    for key, value in FIELD.findall(source_text):
        if key == "name":
            out.append({"name": value})
        elif out and key not in out[-1]:
            out[-1][key] = value
    return out


def main() -> None:
    catalog = []
    for f in FILES:
        req = urllib.request.Request(BASE + f, headers={"User-Agent": "tuvi-research-bot/0.1"})
        with urllib.request.urlopen(req, timeout=30) as r:
            for e in entries(r.read().decode()):
                catalog.append({"file": f, **e, "in_quanshu": find(e["name"])})
    print(json.dumps(catalog, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
