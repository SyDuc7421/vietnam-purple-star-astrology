"""[3] facts: Chart → FactSheet (SPEC §6.1). Pure function; mỗi fact có id ổn định để AI trích dẫn.

Id: f.<cung>.<sao>[.flowing] · f.<cung>.trine · f.<cung>.malefic_convergence · f.<cung>.flank · f.<cung>.no_main_star
    f.<cung>.minor_stars · f.<cung>.tuan · f.<cung>.triet · f.transformation.<loc|quyen|khoa|ky> · f.period.current_decade
    f.period.minor_limit · f.period.yearly_transformation.<loc|quyen|khoa|ky> · f.period.monthly.<1..12>
    f.period.decade.<cung> · f.body_palace

Fact hạn mang sẵn lớp đối chiếu với lá số gốc để luận hạn theo thứ tự gốc → đại hạn → tiểu hạn: tam phương của cung hạn
(tên cung gốc), `coincides` (hạn rơi vào cung Mệnh/Thân), Tuần Triệt tại cung hạn (`voids`), `phase` đầu/giữa/cuối đại hạn,
`coincides_decade` (tiểu hạn đồng cung hay trong tam phương đại hạn), Lưu Thái Tuế (`yearly_thai_tue`). Lưu Tứ Hóa an theo can năm xem
(bảng TU_HOA), chỉ là fact, không thêm sao vào Chart. Lưu nguyệt: tháng Giêng tại lưu Đẩu Quân (từ Thái Tuế năm xem
đếm nghịch tới tháng sinh rồi thuận tới giờ sinh, cùng công thức Đẩu Quân gốc), các tháng sau đếm thuận (docs/decisions/010).
"""

from tuvi_engine.chart import BRANCHES
from tuvi_engine.stars import TU_HOA

SAT_TINH = ("kinh_duong", "da_la", "dia_khong", "dia_kiep", "hoa_tinh", "linh_tinh")
HOA = {"hoa_loc": "loc", "hoa_quyen": "quyen", "hoa_khoa": "khoa", "hoa_ky": "ky"}
# Nhóm phụ tinh để luận tác động lên chính tinh (fact star_in_palace.group); sao không có trong bảng → "other"
STAR_GROUP = {
    **dict.fromkeys(("ta_phu", "huu_bat", "van_xuong", "van_khuc", "thien_khoi", "thien_viet"), "six_auspicious"),
    **dict.fromkeys(SAT_TINH, "six_malefic"),
    **dict.fromkeys(("loc_ton", "thien_ma"), "loc_ma"),
    **dict.fromkeys(HOA, "transformation"),
    **dict.fromkeys(("dao_hoa", "hong_loan", "thien_hy", "thien_dieu"), "romance"),
    **dict.fromkeys(
        ("thien_hinh", "thien_khoc", "thien_hu", "dai_hao", "tieu_hao", "tang_mon", "bach_ho", "kiep_sat",
         "pha_toai", "co_than", "qua_tu", "thien_la", "dia_vong", "luu_ha", "thien_khong"),
        "punishment",
    ),
    **dict.fromkeys(
        ("long_tri", "phuong_cac", "tam_thai", "bat_toa", "an_quang", "thien_quy", "thien_quan", "thien_phuc",
         "thien_duc", "nguyet_duc", "giai_than", "thien_giai", "dia_giai", "quoc_an", "thai_phu", "phong_cao",
         "thien_tho", "thien_tai", "thien_y", "hoa_cai"),
        "minor_auspicious",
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
    return "main" if star["kind"] == "main" else STAR_GROUP.get(star["id"], "other")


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
                    "id": f"f.{name}.{s['id']}{'.flowing' if s.get('flowing') else ''}",
                    "type": "star_in_palace",
                    "palace": name,
                    "branch": b,
                    "star": s["id"],
                    "kind": s["kind"],
                    "group": star_group(s),
                    "brightness": s.get("brightness"),
                    "polarity": s["polarity"],
                    "flowing": bool(s.get("flowing")),
                }
            )

        th1, th2, xung = trine_branches(b)
        group = (b, th1, th2, xung)
        facts.append(
            {
                "id": f"f.{name}.trine",
                "type": "trine",
                "palace": name,
                "branch": b,
                "trine_palaces": [ref(th1), ref(th2)],
                "opposite": ref(xung),
                "stars": [sid for g in group for sid in natal(by_branch[g])],
            }
        )

        facts.append(
            {
                "id": f"f.{name}.malefic_convergence",
                "type": "malefic_convergence",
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
                "id": f"f.{name}.flank",
                "type": "flanking",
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
                    "id": f"f.{name}.no_main_star",
                    "type": "no_main_star",
                    "palace": name,
                    "branch": b,
                    "borrowed_from": ref(xung),
                    "stars": [s["id"] for s in borrowed["stars"] if s["kind"] == "main"],
                }
            )

        # Phụ tinh quanh cung theo vị trí và nhóm, kèm chính tinh (Vô Chính Diệu thì mượn xung chiếu),
        # để luận phụ tinh tác động lên chính tinh. Nhóm "other" chỉ tính khi đồng cung.
        def minor(branches: list[str], with_other: bool) -> dict[str, list[str]]:
            out: dict[str, list[str]] = {}
            for g in branches:
                for st in by_branch[g]["stars"]:
                    grp = star_group(st)
                    if st.get("flowing") or grp == "main" or (grp == "other" and not with_other):
                        continue
                    out.setdefault(grp, []).append(st["id"])
            return out

        host = p if any(s["kind"] == "main" for s in p["stars"]) else by_branch[xung]
        facts.append(
            {
                "id": f"f.{name}.minor_stars",
                "type": "minor_stars",
                "palace": name,
                "branch": b,
                "main": [
                    {"star": s["id"], "brightness": s.get("brightness"), **ref(host["branch"])}
                    for s in host["stars"]
                    if s["kind"] == "main" and not s.get("flowing")
                ],
                "same_palace": minor([b], True),
                "opposite": minor([xung], False),
                "trine_palaces": minor([th1, th2], False),
                "flank": minor([shift(b, -1), shift(b, 1)], False),
            }
        )

        for kind in ("tuan", "triet"):
            if b in tb[kind]:
                facts.append({"id": f"f.{name}.{kind}", "type": "voids", "palace": name, "branch": b, "kind": kind})

    for p in chart["palaces"]:
        for s in p["stars"]:
            if s["id"] in HOA and not s.get("flowing"):
                facts.append(
                    {
                        "id": f"f.transformation.{HOA[s['id']]}",
                        "type": "transformation",
                        "transformation": s["id"],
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
            "trine_palaces": [ref(th1), ref(th2)],
            "opposite": ref(xung),
            "coincides": [k for k, cb in (("menh", tb["life_branch"]), ("than", tb["body_branch"])) if cb == b],
            "voids": [k for k in ("tuan", "triet") if b in tb[k]],
        }

    decade = next((p for p in chart["palaces"] if p["decade_start"] <= age <= p["decade_start"] + 9), None)
    # Bản đồ đại hạn: 12 chặng theo tuổi (overview: "Các chặng đời", câu hỏi nghiệm lý theo mốc đã qua)
    for p in sorted(chart["palaces"], key=lambda p: p["decade_start"]):
        facts.append(
            {
                "id": f"f.period.decade.{p['name']}",
                "type": "decade",
                "range": [p["decade_start"], p["decade_start"] + 9],
                "main": [{"star": s["id"], "brightness": s.get("brightness")} for s in p["stars"] if s["kind"] == "main"],
                "current": p is decade,
                **ref(p["branch"]),
            }
        )
    if decade:
        offset = age - decade["decade_start"]
        facts.append(
            {
                "id": "f.period.current_decade",
                "type": "period",
                "age": age,
                "range": [decade["decade_start"], decade["decade_start"] + 9],
                "phase": "early" if offset <= 2 else "middle" if offset <= 6 else "late",
                **period_overlay(decade["branch"]),
            }
        )
    year_branch = BRANCHES[(tb["view_year"] + 8) % 12]
    minor_limit = next(p for p in chart["palaces"] if p["minor_limit_branch"] == year_branch)
    coincides_decade = None
    if decade:
        if minor_limit["branch"] == decade["branch"]:
            coincides_decade = "same_palace"
        elif minor_limit["branch"] in trine_branches(decade["branch"]):
            coincides_decade = "trine"
    facts.append(
        {
            "id": "f.period.minor_limit",
            "type": "period",
            "age": age,
            "year_branch": year_branch,
            "coincides_decade": coincides_decade,
            "yearly_thai_tue": ref(year_branch),
            **period_overlay(minor_limit["branch"]),
        }
    )

    # Lưu Tứ Hóa theo can năm xem; cung = cung sao gốc đang đóng. natal_transformations: Hóa gốc đã có trên sao đó (Lộc Kỵ gặp nhau…)
    can = (tb["view_year"] + 6) % 10 + 1
    where = {s["id"]: p for p in chart["palaces"] for s in p["stars"] if not s.get("flowing")}
    for hoa, star in zip(HOA, TU_HOA[can]):
        p = where[star]
        facts.append(
            {
                "id": f"f.period.yearly_transformation.{HOA[hoa]}",
                "type": "yearly_transformation",
                "transformation": hoa,
                "host_star": star,
                "natal_transformations": [s["id"] for s in p["stars"] if s["id"] in HOA and s.get("transforms") == star],
                **ref(p["branch"]),
            }
        )

    # Lưu nguyệt (docs/decisions/010): tháng Giêng = lưu Đẩu Quân = Thái Tuế năm xem − (tháng sinh − 1) + giờ sinh (Tý = 0)
    start = shift(year_branch, chart["meta"]["input"]["hour"] - (tb["lunar"]["m"] - 1))
    for k in range(1, 13):
        facts.append({"id": f"f.period.monthly.{k}", "type": "monthly", "month": k, **ref(shift(start, k - 1))})

    facts.append({"id": "f.body_palace", "type": "body_palace", **ref(tb["body_branch"])})
    return {"facts": facts}
