"""[5] kb: knowledge base tra theo key (SPEC §7.1). Không dùng vector search.

Nội dung ở <repo>/kb/ (Markdown + front-matter), đổi bằng biến môi trường TUVI_KB_DIR.
Key: <sao>.<cung>.<nhóm đắc tính> · sao.<sao> · cung.<cung> · cach.<id>[.<ghi chú>]
(sao.* / cung.* có tiền tố vì "phuc_duc" vừa là sao vừa là cung.)
kb_version = hash nội dung toàn bộ entry + glossary + câu phú (phu/*.yaml).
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
    for path in sorted(root.glob("phu/*.yaml")):
        digest.update(str(path.relative_to(root)).encode() + b"\0" + path.read_bytes())
    digest.update((root / "glossary.yaml").read_bytes())
    return entries, digest.hexdigest()[:12]


@cache
def load_glossary() -> list[dict]:
    return yaml.safe_load((kb_dir() / "glossary.yaml").read_text("utf-8"))
