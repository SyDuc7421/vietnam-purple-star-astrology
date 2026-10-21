"""Chuyển nhãn tiếng Việt → id ASCII (SPEC §1.3: id ≠ label)."""

import re
import unicodedata

# "Quan Phủ" (vòng Bác Sĩ) và "Quan Phù" (vòng Thái Tuế) chỉ khác dấu (SPEC P6)
_SPECIAL = {
    "quan phủ": "quan_phu_bs",
    "ln văn tinh": "luu_nien_van_tinh",
    "tràng sinh": "truong_sinh",
    # Tỵ/Tị bỏ dấu trùng với Tý
    "tỵ": "ti",
    "tị": "ti",
}


def slug(label: str) -> str:
    key = " ".join(label.strip().lower().split())
    if key in _SPECIAL:
        return _SPECIAL[key]
    # lasotuvi dùng cả "Ð" (U+00D0) lẫn "Đ" (U+0110)
    s = key.replace("đ", "d").replace("ð", "d")
    s = unicodedata.normalize("NFD", s)
    s = "".join(ch for ch in s if unicodedata.category(ch) != "Mn")
    return re.sub(r"[^a-z0-9]+", "_", s).strip("_")
