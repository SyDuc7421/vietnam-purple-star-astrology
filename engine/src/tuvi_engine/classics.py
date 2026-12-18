"""Hán văn 紫微斗數全書 卷一–三 (public domain, Wikisource) để kiểm trích dẫn của câu phú và rule.

Văn bản ở <repo>/docs/classics/quanshu/juan<N>.txt (tải bằng tools/fetch_classics.py),
đổi bằng biến môi trường TUVI_CLASSICS_DIR. So khớp sau khi chuẩn hóa: bỏ dấu câu, ký hiệu,
khoảng trắng; không đổi giản thể sang phồn thể (corpus trộn hai dạng), trích dẫn phải chép đúng ký tự.
"""

import os
import re
import unicodedata
from functools import cache
from pathlib import Path


def classics_dir() -> Path:
    default = Path(__file__).resolve().parents[3] / "docs" / "classics" / "quanshu"
    return Path(os.environ.get("TUVI_CLASSICS_DIR", default))


def normalize(s: str) -> str:
    return "".join(ch for ch in s if unicodedata.category(ch)[0] in "LN")


@cache
def _volumes() -> tuple[tuple[str, str, tuple[tuple[int, str], ...]], ...]:
    """(quyển, văn bản đã chuẩn hóa, [(vị trí bắt đầu, tiêu đề mục)]) cho từng quyển."""
    out = []
    for path in sorted(classics_dir().glob("juan*.txt")):
        head, *lines = path.read_text().splitlines()
        vol = re.search(r"/(卷\S+)", head).group(1)
        text, sections, section = "", [], ""
        for line in lines:
            if line.startswith("## "):
                section = line[3:].strip()
                sections.append((len(text), section))
            text += normalize(line)
        out.append((vol, text, tuple(sections)))
    return tuple(out)


def corpus() -> str:
    return "".join(text for _, text, _ in _volumes())


def find(quote: str) -> list[tuple[str, str]]:
    """Các (quyển, tiêu đề mục) nơi `quote` xuất hiện; rỗng nếu không có."""
    q = normalize(quote)
    if not q:
        return []
    hits = []
    for vol, text, sections in _volumes():
        for m in re.finditer(re.escape(q), text):
            section = next((s for pos, s in reversed(sections) if pos <= m.start()), "")
            hits.append((vol, section))
    return hits
