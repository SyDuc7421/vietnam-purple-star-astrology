"""Chuyển một lá số tham chiếu (JSON nhập tay, định dạng "Thiên bàn"/"Địa bàn") thành file golden.

    uv run python tools/import_reference.py ref.json --source "tuvidaiviet.com, nhập tay 2026-10-22" \
        [--region north|south] > tests/golden/<id>.json

Không ghi họ tên vào golden (SPEC §9). Không so ngũ hành (P7 chưa chốt).
"""

import argparse
import json
import re
import sys

from tuvi_engine.stars import CHINH_TINH, STAR_ID, TRANG_SINH_ID
from tuvi_engine.text import slug

BRANCHES = ["ty", "suu", "dan", "mao", "thin", "ti", "ngo", "mui", "than", "dau", "tuat", "hoi"]
STEM_BY_INITIAL = {"G": "giap", "Ấ": "at", "B": "binh", "Đ": "dinh", "M": "mau", "K": "ky", "C": "canh", "T": "tan", "N": "nham", "Q": "quy"}
PALACES = {"menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc", "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de"}
BRIGHTNESS = {"M": "M", "V": "V", "Đ": "D", "B": "B", "H": "H"}
KNOWN_STARS = set(STAR_ID.values())
KNOWN_TS = set(TRANG_SINH_ID.values())


def branch(label: str) -> str:
    b = slug(label)
    if b not in BRANCHES:
        raise SystemExit(f"Không nhận ra địa chi: {label!r}")
    return b


def star(label: str, polarity: str | None) -> dict:
    m = re.fullmatch(r"\s*(.+?)\s*(?:\((M|V|Đ|B|H)\))?\s*", label)
    name, bri = m.group(1), m.group(2)
    luu = name.startswith("L.")
    sid = slug(name[2:] if luu else name)
    if sid not in KNOWN_STARS:
        raise SystemExit(f"Không nhận ra sao: {label!r} → {sid}")
    out = {"id": sid, "polarity": polarity}
    if bri:
        out["brightness"] = BRIGHTNESS[bri]
    if luu:
        out["flowing"] = True
    return out


def palace_name(label: str) -> tuple[str, bool]:
    is_body = "<Thân>" in label or "‹Thân›" in label
    name = slug(re.sub(r"[<‹]Thân[>›]", "", label))
    # Nguồn viết tắt tên cung khi kèm <Thân>. Thân chỉ cư Mệnh/Phúc/Quan/Di/Tài/Phu Thê nên "Phu" là Phu Thê
    name = {"quan": "quan_loc", "di": "thien_di", "phuc": "phuc_duc", "tai": "tai_bach", "phu": "phu_the", "the": "phu_the"}.get(name, name)
    if name not in PALACES:
        raise SystemExit(f"Không nhận ra tên cung: {label!r}")
    return name, is_body


def stem_branch(label: str) -> str:
    stem, chi = label.split()
    return f"{slug(stem)}_{branch(chi)}"


def convert(ref: dict, source: str, region: str) -> dict:
    tb, db = ref["Thiên bàn"], ref["Địa bàn"]
    solar_m, lunar_m = re.fullmatch(r"(\d+)\s*\((\d+)\)", tb["Tháng sinh"]).groups()
    solar_d, lunar_d = re.fullmatch(r"(\d+)\s*\((\d+)\)", tb["Ngày sinh"]).groups()
    hh = int(re.match(r"(\d+)", tb["Giờ sinh"]).group(1))
    hour = ((hh + 1) // 2) % 12
    late_rat_hour = hh == 23
    yin_yang = slug(tb["Giới tính âm dương"])  # duong_nam …
    dob = f"{int(tb['Năm sinh']):04d}-{int(solar_m):02d}-{int(solar_d):02d}"

    palaces = {}
    for c in db["Danh sách Cung"]:
        stem_initial, chi = c["Can cung"].split(".")
        b = branch(chi)
        name, is_body = palace_name(c["Tên"])
        stars = [star(s, None) for s in c["Sao chính tinh"]]
        for s in stars:
            if s["id"] not in CHINH_TINH:
                raise SystemExit(f"{s['id']} không phải chính tinh")
        stars += [star(s["Tên"], "good") for s in c["Sao tốt"]]
        stars += [star(s["Tên"], "bad") for s in c["Sao xấu"]]
        ts = slug(c["Sao trường sinh"])
        if ts not in KNOWN_TS:
            raise SystemExit(f"Không nhận ra sao Tràng Sinh: {c['Sao trường sinh']!r}")
        palaces[b] = {
            "name": name,
            "stem": STEM_BY_INITIAL[stem_initial],
            "is_body": is_body,
            "decade_start": c["Đại hạn"],
            "minor_limit_branch": branch(c["Tiểu hạn"]),
            "life_stage": ts,
            "stars": sorted(stars, key=lambda s: (s["id"], s.get("flowing", False))),
        }
    if len(palaces) != 12:
        raise SystemExit("Thiếu cung")

    return {
        "id": f"{dob}_{BRANCHES[hour]}_{yin_yang}",
        "source": source,
        "input": {
            "dob": dob,
            "hour": hour,
            "gender": "male" if yin_yang.endswith("nam") else "female",
            "region": region,
            "late_rat_hour": late_rat_hour,
            "view_year": int(tb["Năm xem"]),
        },
        "expected": {
            "center": {
                "lunar": {"m": int(lunar_m), "d": int(lunar_d)},
                "stem_branch": {
                    "year": stem_branch(tb["Năm sinh can chi"]),
                    "month": stem_branch(tb["Tháng sinh can chi"]),
                    # Tý muộn: nguồn không đổi can chi ngày/giờ sang hôm sau, SPEC §5.2 thì đổi
                    # (docs/decisions/004) → không so hai trường này
                    **({} if late_rat_hour else {
                        "day": stem_branch(tb["Ngày sinh can chi"]),
                        "hour": stem_branch(tb["Giờ sinh can chi"]),
                    }),
                },
                "yin_yang": yin_yang,
                "nayin": slug(tb["Mệnh"]),
                "cuc": slug(tb["Cục"]),
                "life_ruler": slug(tb["Mệnh chủ"]),
                "body_ruler": slug(tb["Thân chủ"]),
                **({"yin_yang_harmony": {"thuan_ly": "concordant", "nghich_ly": "discordant"}[slug(tb["Thuận/Nghịch"]).removeprefix("am_duong_")]} if "Thuận/Nghịch" in tb else {}),
                "life_branch": branch(db["Cung Mệnh an tại"]),
                "body_branch": branch(db["Cung Thân an tại"]),
                "tuan": sorted(map(branch, db["Sao Tuần an tại"]), key=BRANCHES.index),
                "triet": sorted(map(branch, db["Sao Triệt an tại"]), key=BRANCHES.index),
            },
            "palaces": palaces,
        },
    }


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("file")
    ap.add_argument("--source", required=True)
    ap.add_argument("--region", default="north", choices=["north", "south"])
    args = ap.parse_args()
    ref = json.load(open(args.file, encoding="utf-8"))
    json.dump(convert(ref, args.source, args.region), sys.stdout, ensure_ascii=False, indent=2)
    sys.stdout.write("\n")
