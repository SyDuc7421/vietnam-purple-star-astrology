from dataclasses import dataclass
from datetime import date, timedelta
from functools import cache
from importlib.resources import files
from typing import Literal

import yaml
from lasotuvi.Lich_HND import S2L

Region = Literal["north", "south"]


@dataclass(frozen=True)
class ChartInput:
    dob: date
    hour: int
    gender: Literal["male", "female"]
    region: Region = "north"
    late_rat_hour: bool = False
    view_year: int | None = None


@dataclass(frozen=True)
class Normalized:
    effective_solar: date
    tz: int
    lunar_d: int
    lunar_m: int
    lunar_y: int
    leap: bool
    late_rat_hour: bool


@cache
def _tz_table() -> list[dict]:
    rows = yaml.safe_load(files("tuvi_engine").joinpath("data/vn_tz_history.yaml").read_text("utf-8"))
    return sorted(rows, key=lambda r: r["from"])


def tz_offset(d: date, region: Region) -> int:
    offset = 7
    for row in _tz_table():
        if d >= row["from"]:
            offset = row[region]
    return offset


def normalize(inp: ChartInput) -> Normalized:
    if not 0 <= inp.hour <= 11:
        raise ValueError("INVALID_HOUR: giờ sinh phải từ 0 (Tý) đến 11 (Hợi)")
    if inp.region not in ("north", "south"):
        raise ValueError("INVALID_REGION: region phải là north hoặc south")
    if inp.late_rat_hour and inp.hour != 0:
        raise ValueError("INVALID_HOUR: Tý muộn chỉ dùng với giờ Tý")
    if not 1900 <= inp.dob.year <= 2100:
        raise ValueError("INVALID_DATE: năm sinh phải trong khoảng 1900–2100")

    effective_solar = inp.dob + timedelta(days=1) if inp.late_rat_hour else inp.dob
    tz = tz_offset(effective_solar, inp.region)
    d, m, y, leap = S2L(effective_solar.day, effective_solar.month, effective_solar.year, timeZone=tz)
    return Normalized(effective_solar=effective_solar, tz=tz, lunar_d=d, lunar_m=m, lunar_y=y, leap=bool(leap), late_rat_hour=inp.late_rat_hour)
