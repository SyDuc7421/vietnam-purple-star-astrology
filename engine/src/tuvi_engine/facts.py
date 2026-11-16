"""[3] facts: Chart → FactSheet (SPEC §6.1). Pure function; mỗi fact có id ổn định để AI trích dẫn.

Id: f.<cung>.<sao>[.luu] · f.<cung>.tam_phuong · f.<cung>.sat_hoi · f.<cung>.giap · f.<cung>.vcd · f.<cung>.phu_tinh
    f.<cung>.tuan · f.<cung>.triet · f.tu_hoa.<loc|quyen|khoa|ky> · f.han.dai_han_hien_tai
    f.han.tieu_han · f.han.luu_tu_hoa.<loc|quyen|khoa|ky> · f.han.luu_nguyet.<1..12> · f.han.dai_han.<cung> · f.than_cu

Fact hạn mang sẵn lớp đối chiếu với lá số gốc để luận hạn theo thứ tự gốc → đại hạn → tiểu hạn: tam phương của cung hạn
(tên cung gốc), `trung` (hạn rơi vào cung Mệnh/Thân), Tuần Triệt tại cung hạn, `giai_doan` đầu/giữa/cuối đại hạn,
`trung_dai_han` (tiểu hạn đồng cung hay trong tam phương đại hạn), Lưu Thái Tuế. Lưu Tứ Hóa an theo can năm xem
(bảng TU_HOA), chỉ là fact, không thêm sao vào Chart. Lưu nguyệt: tháng Giêng tại lưu Đẩu Quân (từ Thái Tuế năm xem
đếm nghịch tới tháng sinh rồi thuận tới giờ sinh, cùng công thức Đẩu Quân gốc), các tháng sau đếm thuận (docs/decisions/010).
"""

from tuvi_engine.chart import BRANCHES
from tuvi_engine.stars import TU_HOA

SAT_TINH = ("kinh_duong", "da_la", "dia_khong", "dia_kiep", "hoa_tinh", "linh_tinh")
HOA = {"hoa_loc": "loc", "hoa_quyen": "quyen", "hoa_khoa": "khoa", "hoa_ky": "ky"}
# Nhóm phụ tinh để luận tác động lên chính tinh (fact star_in_palace.group); sao không có trong bảng → "khac"
STAR_GROUP = {
    **dict.fromkeys(("ta_phu", "huu_bat", "van_xuong", "van_khuc", "thien_khoi", "thien_viet"), "luc_cat"),
    **dict.fromkeys(SAT_TINH, "luc_sat"),
    **dict.fromkeys(("loc_ton", "thien_ma"), "loc_ma"),
    **dict.fromkeys(HOA, "tu_hoa"),
    **dict.fromkeys(("dao_hoa", "hong_loan", "thien_hy", "thien_dieu"), "dao_hoa"),
    **dict.fromkeys(
        ("thien_hinh", "thien_khoc", "thien_hu", "dai_hao", "tieu_hao", "tang_mon", "bach_ho", "kiep_sat",
         "pha_toai", "co_than", "qua_tu", "thien_la", "dia_vong", "luu_ha", "thien_khong"),
        "hinh_hao",
    ),
    **dict.fromkeys(
        ("long_tri", "phuong_cac", "tam_thai", "bat_toa", "an_quang", "thien_quy", "thien_quan", "thien_phuc",
         "thien_duc", "nguyet_duc", "giai_than", "thien_giai", "dia_giai", "quoc_an", "thai_phu", "phong_cao",
         "thien_tho", "thien_tai", "thien_y", "hoa_cai"),
        "cat_phu",
    ),
}
# Cặp sao giáp cung (mỗi bên một sao)
GIAP_PAIRS = {
    "ta_huu": ("ta_phu", "huu_bat"),
    "xuong_khuc": ("van_xuong", "van_khuc"),
    "khoi_viet": ("thien_khoi", "thien_viet"),
    "kinh_da": ("kinh_duong", "da_la"),
    "khong_kiep": ("dia_khong", "dia_kiep"),
    "hoa_linh": ("hoa_tinh", "linh_tinh"),
    "nhat_nguyet": ("thai_duong", "thai_am"),
}


def star_group(star: dict) -> str:
    return "chinh" if star["kind"] == "main" else STAR_GROUP.get(star["id"], "khac")


def shift(branch: str, n: int) -> str:
    return BRANCHES[(BRANCHES.index(branch) + n) % 12]


def natal(palace: dict) -> list[str]:
    return [s["id"] for s in palace["stars"] if not s.get("flowing")]


def trine_branches(branch: str) -> tuple[str, str, str]:
    """(tam hợp 1, tam hợp 2, xung chiếu)"""
    return shift(branch, 4), shift(branch, 8), shift(branch, 6)


def build_facts(chart: dict) -> dict:
    by_branch = {p["branch"]: p for p in chart["palaces"]}
    tb = chart["center"]
    facts: list[dict] = []

    def ref(b: str) -> dict:
        return {"palace": by_branch[b]["name"], "branch": b}

    for p in chart["palaces"]:
        name, b = p["name"], p["branch"]

        for s in p["stars"]:
            facts.append(
                {
                    "id": f"f.{name}.{s['id']}{'.luu' if s.get('flowing') else ''}",
                    "type": "star_in_palace",
                    "palace": name,
                    "branch": b,
                    "star": s["id"],
                    "kind": s["kind"],
                    "group": star_group(s),
                    "brightness": s.get("brightness"),
                    "polarity": s["polarity"],
                    "luu": bool(s.get("flowing")),
                }
            )

        th1, th2, xung = trine_branches(b)
        group = (b, th1, th2, xung)
        facts.append(
            {
                "id": f"f.{name}.tam_phuong",
                "type": "tam_phuong",
                "palace": name,
                "branch": b,
                "tam_hop": [ref(th1), ref(th2)],
                "xung": ref(xung),
                "stars": [sid for g in group for sid in natal(by_branch[g])],
            }
        )

        facts.append(
            {
                "id": f"f.{name}.sat_hoi",
                "type": "sat_tinh_hoi",
                "palace": name,
                "branch": b,
                "stars": [
                    {"star": sid, **ref(g)} for g in group for sid in natal(by_branch[g]) if sid in SAT_TINH
                ],
            }
        )

        left, right = natal(by_branch[shift(b, -1)]), natal(by_branch[shift(b, 1)])
        facts.append(
            {
                "id": f"f.{name}.giap",
                "type": "giap_cung",
                "palace": name,
                "branch": b,
                "left": {**ref(shift(b, -1)), "stars": left},
                "right": {**ref(shift(b, 1)), "stars": right},
                "pairs": [
                    k for k, (a, c) in GIAP_PAIRS.items() if (a in left and c in right) or (c in left and a in right)
                ],
            }
        )

        if not any(s["kind"] == "main" for s in p["stars"]):
            borrowed = by_branch[xung]
            facts.append(
                {
                    "id": f"f.{name}.vcd",
                    "type": "vcd",
                    "palace": name,
                    "branch": b,
                    "borrowed_from": ref(xung),
                    "stars": [s["id"] for s in borrowed["stars"] if s["kind"] == "main"],
                }
            )

        # Phụ tinh quanh cung theo vị trí và nhóm, kèm chính tinh (Vô Chính Diệu thì mượn xung chiếu),
        # để luận phụ tinh tác động lên chính tinh. Nhóm "khac" chỉ tính khi đồng cung.
        def phu(branches: list[str], with_other: bool) -> dict[str, list[str]]:
            out: dict[str, list[str]] = {}
            for g in branches:
                for st in by_branch[g]["stars"]:
                    grp = star_group(st)
                    if st.get("flowing") or grp == "chinh" or (grp == "khac" and not with_other):
                        continue
                    out.setdefault(grp, []).append(st["id"])
            return out

        host = p if any(s["kind"] == "main" for s in p["stars"]) else by_branch[xung]
        facts.append(
            {
                "id": f"f.{name}.phu_tinh",
                "type": "phu_tinh",
                "palace": name,
                "branch": b,
                "chinh": [
                    {"star": s["id"], "brightness": s.get("brightness"), **ref(host["branch"])}
                    for s in host["stars"]
                    if s["kind"] == "main" and not s.get("flowing")
                ],
                "dong_cung": phu([b], True),
                "xung_chieu": phu([xung], False),
                "tam_hop": phu([th1, th2], False),
                "giap": phu([shift(b, -1), shift(b, 1)], False),
            }
        )

        for kind in ("tuan", "triet"):
            if b in tb[kind]:
                facts.append({"id": f"f.{name}.{kind}", "type": "tuan_triet", "palace": name, "branch": b, "kind": kind})

    for p in chart["palaces"]:
        for s in p["stars"]:
            if s["id"] in HOA and not s.get("flowing"):
                facts.append(
                    {
                        "id": f"f.tu_hoa.{HOA[s['id']]}",
                        "type": "tu_hoa",
                        "hoa": s["id"],
                        "host_star": s.get("transforms"),
                        **ref(p["branch"]),
                    }
                )

    # Hạn tại năm xem: tuổi âm = năm xem − năm âm sinh + 1
    age = tb["view_year"] - tb["lunar"]["y"] + 1

    def period_overlay(b: str) -> dict:
        th1, th2, xung = trine_branches(b)
        return {
            **ref(b),
            "tam_hop": [ref(th1), ref(th2)],
            "xung": ref(xung),
            "trung": [k for k, cb in (("menh", tb["life_branch"]), ("than", tb["body_branch"])) if cb == b],
            "tuan_triet": [k for k in ("tuan", "triet") if b in tb[k]],
        }

    dai_han = next((p for p in chart["palaces"] if p["decade_start"] <= age <= p["decade_start"] + 9), None)
    # Bản đồ đại hạn: 12 chặng theo tuổi (tong_quan: "Các chặng đời", câu hỏi nghiệm lý theo mốc đã qua)
    for p in sorted(chart["palaces"], key=lambda p: p["decade_start"]):
        facts.append(
            {
                "id": f"f.han.dai_han.{p['name']}",
                "type": "dai_han",
                "range": [p["decade_start"], p["decade_start"] + 9],
                "chinh": [{"star": s["id"], "brightness": s.get("brightness")} for s in p["stars"] if s["kind"] == "main"],
                "hien_tai": p is dai_han,
                **ref(p["branch"]),
            }
        )
    if dai_han:
        offset = age - dai_han["decade_start"]
        facts.append(
            {
                "id": "f.han.dai_han_hien_tai",
                "type": "han",
                "age": age,
                "range": [dai_han["decade_start"], dai_han["decade_start"] + 9],
                "giai_doan": "dau" if offset <= 2 else "giua" if offset <= 6 else "cuoi",
                **period_overlay(dai_han["branch"]),
            }
        )
    year_branch = BRANCHES[(tb["view_year"] + 8) % 12]
    tieu_han = next(p for p in chart["palaces"] if p["minor_limit_branch"] == year_branch)
    trung_dai_han = None
    if dai_han:
        if tieu_han["branch"] == dai_han["branch"]:
            trung_dai_han = "dong_cung"
        elif tieu_han["branch"] in trine_branches(dai_han["branch"]):
            trung_dai_han = "tam_phuong"
    facts.append(
        {
            "id": "f.han.tieu_han",
            "type": "han",
            "age": age,
            "year_branch": year_branch,
            "trung_dai_han": trung_dai_han,
            "luu_thai_tue": ref(year_branch),
            **period_overlay(tieu_han["branch"]),
        }
    )

    # Lưu Tứ Hóa theo can năm xem; cung = cung sao gốc đang đóng. hoa_goc: Hóa gốc đã có trên sao đó (Lộc Kỵ gặp nhau…)
    can = (tb["view_year"] + 6) % 10 + 1
    where = {s["id"]: p for p in chart["palaces"] for s in p["stars"] if not s.get("flowing")}
    for hoa, star in zip(HOA, TU_HOA[can]):
        p = where[star]
        facts.append(
            {
                "id": f"f.han.luu_tu_hoa.{HOA[hoa]}",
                "type": "luu_tu_hoa",
                "hoa": hoa,
                "host_star": star,
                "hoa_goc": [s["id"] for s in p["stars"] if s["id"] in HOA and s.get("transforms") == star],
                **ref(p["branch"]),
            }
        )

    # Lưu nguyệt (docs/decisions/010): tháng Giêng = lưu Đẩu Quân = Thái Tuế năm xem − (tháng sinh − 1) + giờ sinh (Tý = 0)
    start = shift(year_branch, chart["meta"]["input"]["hour"] - (tb["lunar"]["m"] - 1))
    for k in range(1, 13):
        facts.append({"id": f"f.han.luu_nguyet.{k}", "type": "luu_nguyet", "thang": k, **ref(shift(start, k - 1))})

    facts.append({"id": "f.than_cu", "type": "than_cu", **ref(tb["body_branch"])})
    return {"facts": facts}
