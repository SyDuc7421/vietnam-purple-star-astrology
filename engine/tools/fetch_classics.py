"""Tải Hán văn 紫微斗數全書 卷一–三 từ zh.wikisource.org (public domain) thành văn bản thuần.

    uv run python tools/fetch_classics.py ../docs/classics/quanshu [--revid 卷一=13706661 ...]

Mỗi quyển ghi ra juan<N>.txt. Dòng đầu: `# 紫微斗數全書/卷N revid=<id> fetched=<YYYY-MM-DD> source=zh.wikisource.org`.
Tiêu đề mục wiki (==…==) thành dòng `## …`; bỏ template, link, thẻ, chữ đậm. Không sửa chữ:
Wikisource trộn phồn thể và giản thể (卷二, 卷三, nửa sau 卷一), giữ nguyên. Wikisource chưa có 卷四.
"""

import argparse
import json
import re
import sys
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path

API = "https://zh.wikisource.org/w/api.php"
VOLUMES = {1: "卷一", 2: "卷二", 3: "卷三"}
USER_AGENT = "tuvi-research-bot/0.1"


def fetch(page: str, revid: int | None) -> tuple[int, str]:
    params = {"action": "parse", "prop": "wikitext|revid", "format": "json", "formatversion": "2"}
    params |= {"oldid": str(revid)} if revid else {"page": page}
    req = urllib.request.Request(f"{API}?{urllib.parse.urlencode(params)}", headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = json.load(r)["parse"]
    return data["revid"], data["wikitext"]


def clean(wikitext: str) -> str:
    t = re.sub(r"\{\{YL\|([^}]*)\}\}", r"\1", wikitext)  # 年號: giữ chữ
    t = re.sub(r"\{\{[^{}]*\}\}", "", t)
    t = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", t)
    t = re.sub(r"</?(?:onlyinclude|poem|nowiki)\s*/?>", "", t)
    t = t.replace("'''", "")
    lines = []
    for line in t.splitlines():
        line = line.rstrip()
        m = re.fullmatch(r"(=+)\s*(.*?)\s*\1", line.strip())
        lines.append(f"## {m.group(2)}" if m else line)
    return re.sub(r"\n{3,}", "\n\n", "\n".join(lines)).strip() + "\n"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("out_dir", type=Path)
    ap.add_argument("--revid", action="append", default=[], help="卷一=13706661 để tải đúng revision")
    args = ap.parse_args()
    pinned = dict(r.split("=") for r in args.revid)
    args.out_dir.mkdir(parents=True, exist_ok=True)
    for n, vol in VOLUMES.items():
        page = f"紫微斗數全書/{vol}"
        revid, text = fetch(page, int(pinned[vol]) if vol in pinned else None)
        head = f"# {page} revid={revid} fetched={date.today().isoformat()} source=zh.wikisource.org\n\n"
        (args.out_dir / f"juan{n}.txt").write_text(head + clean(text))
        print(f"{vol}: revid={revid}", file=sys.stderr)


if __name__ == "__main__":
    main()
