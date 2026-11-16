"""Lấy lá số tham chiếu từ API tuvidaiviet.com (người dùng xác nhận có quyền dùng, 2026-10-22).

    uv run python tools/fetch_reference.py <out_dir>

Ghi JSON thô vào <out_dir> (ngoài repo), sau đó chuyển sang golden bằng tools/import_reference.py.
Họ tên gửi đi luôn là "A" (họ tên không ảnh hưởng lá số, SPEC §9). Gọi tuần tự, cách nhau 3 giây.

Tham số API (dò thực tế):
- birthday=dd-mm-yyyy (dương lịch), gender=1 nam / 0 nữ
- hour: site dùng giờ = hour - 1 → khung i (1..11) gửi 2i; Tý sớm gửi 1; Tý muộn (23:00) gửi 24
- Không có tham số miền Bắc/Nam → không lấy năm 1943–1975.
"""

import json
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

# (dd-mm-yyyy, khung giờ 0..11 hoặc "late_rat_hour", giới tính, ghi chú độ phủ)
CASES = [
    ("15-03-1984", 3, "male", "Giáp, dương nam"),
    ("07-08-1985", 5, "female", "Ất, âm nữ"),
    ("21-11-1986", 0, "female", "Bính, dương nữ, Tý sớm"),
    ("12-05-1987", 9, "male", "Đinh, âm nam"),
    ("28-10-1988", 11, "male", "Mậu, dương nam"),
    ("19-06-1989", 2, "female", "Kỷ, âm nữ"),
    ("04-04-1990", 7, "female", "Canh, dương nữ"),
    ("30-07-1991", 10, "male", "Tân, âm nam"),
    ("09-09-1992", 4, "male", "Nhâm, dương nam"),
    ("25-12-1993", 6, "female", "Quý, âm nữ"),
    ("01-01-2000", 8, "male", "trước Tết, năm âm 1999"),
    ("04-02-2000", 1, "female", "giao thừa 2000"),
    ("05-02-2000", 1, "female", "mùng 1 Tết 2000"),
    ("09-02-2024", 6, "male", "giao thừa 2024"),
    ("10-02-2024", 6, "male", "mùng 1 Tết 2024"),
    ("01-06-2020", 3, "female", "tháng 4 nhuận 2020"),
    ("05-04-2023", 9, "male", "tháng 2 nhuận 2023"),
    ("10-08-2017", 11, "female", "tháng 6 nhuận 2017"),
    ("15-08-2025", 5, "male", "tháng 6 nhuận 2025"),
    ("12-03-1999", "late_rat_hour", "male", "Tý muộn"),
    ("20-07-2005", "late_rat_hour", "female", "Tý muộn"),
    ("08-08-2008", 0, "male", "Tý sớm"),
    ("31-12-2015", 7, "female", "cuối năm dương"),
    ("14-02-1976", 4, "male", "1976, sau mốc múi giờ"),
    ("22-09-2002", 10, "female", ""),
    ("03-03-1930", 2, "male", "trước 1943 (+7 cả hai miền)"),
    ("17-11-2011", 8, "female", ""),
    ("26-05-1996", 9, "female", ""),
    # Đợt 2: kiểm tra trên dữ liệu chưa dùng để lập bảng đắc tính (khớp 100%, trừ Cô/Quả năm Thìn)
    ("11-11-1977", 1, "female", "held-out"),
    ("02-07-1983", 10, "male", "held-out"),
    ("18-01-2003", 5, "female", "held-out"),
    ("29-04-2012", 7, "male", "held-out, năm Thìn"),
    ("06-10-2019", 3, "female", "held-out"),
    ("21-03-1995", 0, "male", "held-out, Tý sớm"),
    # Đợt 3 (E2): lấp ô đắc tính chưa gặp — engine dò ngày giờ cho đúng vị trí
    ("09-12-1985", 6, "male", "Thiên Phủ ở Thân"),
    ("02-11-1985", 2, "male", "Hóa Quyền ở Tuất"),
    ("10-01-1985", 2, "male", "Hóa Khoa ở Tị"),
    # Đợt 4 (2026-10-24): 7 ô sao × cung golden chưa gặp — engine dò ngày giờ
    ("15-09-1998", 10, "male", "Ân Quang ở Hợi, Thiên Quý ở Mão"),
    ("16-08-1984", 8, "female", "Bệnh Phù Ngọ, Quan Phủ Mão, Tấu Thư Dậu, Thanh Long Tý"),
    ("26-11-1993", 8, "male", "Hỏa Tinh ở Mùi"),
]

API = "https://tuvidaiviet.com/api/board"


def api_hour(khung: int | str) -> int:
    if khung == "late_rat_hour":
        return 24
    return 1 if khung == 0 else 2 * khung


def main(out_dir: str) -> None:
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    for i, (birthday, khung, gender, note) in enumerate(CASES):
        target = out / f"{birthday}_{khung}_{gender}.json"
        if target.exists():
            continue
        qs = urllib.parse.urlencode(
            {"name": "A", "birthday": birthday, "hour": api_hour(khung), "gender": 1 if gender == "male" else 0}
        )
        with urllib.request.urlopen(f"{API}?{qs}", timeout=30) as r:
            data = json.load(r)
        target.write_text(json.dumps(data, ensure_ascii=False), "utf-8")
        print(f"[{i + 1}/{len(CASES)}] {target.name} {note}", flush=True)
        time.sleep(3)


if __name__ == "__main__":
    main(sys.argv[1])
