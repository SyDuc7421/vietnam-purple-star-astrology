"""[5] kb: knowledge base tra theo key (SPEC §7.1). Không dùng vector search.

Nội dung ở <repo>/kb/ (Markdown + front-matter), đổi bằng biến môi trường TUVI_KB_DIR.
Key: <sao>.<cung>.<nhóm đắc tính> · star.<sao> · palace.<cung> · pattern.<id>[.<ghi chú>] · combo.<id>
    · decade.<cung> · minor_limit.<cung> · period.guide · period_star.<sao> · career.<sao> · body.<sao>
    · base.menh_cuc.<quan hệ> · base.life_ruler.<sao> · base.body_ruler.<sao>
(star.* / palace.* có tiền tố vì "phuc_duc" vừa là sao vừa là cung.)
kb_version = hash nội dung toàn bộ entry + glossary + câu phú (verses/*.yaml).
"""

import hashlib
import os
from functools import cache
from pathlib import Path

import yaml

REQUIRED = {"key", "version", "status", "sources"}
STATUSES = {"draft", "agent_reviewed", "expert_reviewed"}
# Nhóm đắc tính dùng trong key star_palace
GROUPS = {"M": "mieu_vuong", "V": "mieu_vuong", "D": "dac_binh", "B": "dac_binh", "H": "ham"}


def kb_dir() -> Path:
    return Path(os.environ.get("TUVI_KB_DIR", Path(__file__).resolve().parents[3] / "kb"))


def brightness_group(code: str | None) -> str | None:
    return GROUPS.get(code) if code else None


def _parse(path: Path) -> dict:
    text = path.read_text("utf-8")
    if not text.startswith("---\n"):
        raise ValueError(f"{path}: thiếu front-matter")
    _, fm, body = text.split("---\n", 2)
    meta = yaml.safe_load(fm)
    missing = REQUIRED - meta.keys()
    if missing:
        raise ValueError(f"{path}: thiếu {sorted(missing)}")
    if meta["status"] not in STATUSES:
        raise ValueError(f"{path}: status không hợp lệ")
    notes = meta.get("book_notes", [])
    if not all(isinstance(n, str) and n.startswith("tr.") for n in notes):
        raise ValueError(f"{path}: book_notes phải là danh sách chuỗi 'tr.N: …'")
    return {**meta, "body": body.strip()}


@cache
def load_kb() -> tuple[dict[str, dict], str]:
    """(entries theo key, kb_version)."""
    root = kb_dir()
    digest = hashlib.sha256()
    entries: dict[str, dict] = {}
    for path in sorted(p for p in root.rglob("*.md") if p.name != "README.md"):
        digest.update(str(path.relative_to(root)).encode() + b"\0" + path.read_bytes())
        entry = _parse(path)
        if entry["key"] in entries:
            raise ValueError(f"{path}: key trùng {entry['key']}")
        entries[entry["key"]] = entry
    for path in sorted(root.glob("verses/*.yaml")):
        digest.update(str(path.relative_to(root)).encode() + b"\0" + path.read_bytes())
    digest.update((root / "glossary.yaml").read_bytes())
    return entries, digest.hexdigest()[:12]


# Trường chỉ để lưu, không trả qua API, không đưa vào luận giải (kb/README "Ghi chú gốc của sách");
# when, tests của combo chỉ engine dùng; zh, zh_missing: đối chiếu Hán văn của câu phú
PRIVATE = {"book_notes", "when", "tests", "zh", "zh_missing"}


def public(entry: dict) -> dict:
    return {k: v for k, v in entry.items() if k not in PRIVATE}


@cache
def load_glossary() -> list[dict]:
    return yaml.safe_load((kb_dir() / "glossary.yaml").read_text("utf-8"))
