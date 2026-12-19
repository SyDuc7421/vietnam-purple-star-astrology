import re
import unicodedata

_SPECIAL = {
    "quan phủ": "quan_phu_bs",
    "ln văn tinh": "luu_nien_van_tinh",
    "tràng sinh": "truong_sinh",
    "tỵ": "ti",
    "tị": "ti",
}


def slug(label: str) -> str:
    key = " ".join(label.strip().lower().split())
    if key in _SPECIAL:
        return _SPECIAL[key]
    s = key.replace("đ", "d").replace("ð", "d")
    s = unicodedata.normalize("NFD", s)
    s = "".join(ch for ch in s if unicodedata.category(ch) != "Mn")
    return re.sub(r"[^a-z0-9]+", "_", s).strip("_")
