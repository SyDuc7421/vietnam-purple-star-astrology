# 011 — Không an Tứ Hóa đại hạn theo can cung

- Trạng thái: **đã chốt** (người dùng chọn theo đề xuất, 2026-11-15)

## Bối cảnh
Một số trường phái an Tứ Hóa cho từng đại hạn theo can của cung đại hạn (`palaces[].stem` đã có ở `chart.py`). Nam phái không thống nhất có dùng lớp này hay không, và Tử Vi Đẩu Số Toàn Thư không ghi cách an.

## Quyết định
Không thêm fact Tứ Hóa đại hạn. Hạn chỉ dùng Tứ Hóa gốc và Lưu Tứ Hóa theo can năm xem. Lý do: thêm một lớp căn cứ chưa kiểm chứng sẽ làm bài luận nhiều Hóa chồng nhau, khó đối chiếu với sách.

## Phương án khác (chưa dùng)
Fact `f.han.dai_han_tu_hoa.<loc|quyen|khoa|ky>` cùng dạng `luu_tu_hoa`, can lấy từ `stem` của cung đại hạn hiện tại; chỉ nạp cho `dai_han_hien_tai` và `luu_nien`, prompt gọi là "Đại hạn Hóa X" và coi là căn cứ phụ. Phác thảo ở Task 5 của `docs/superpowers/plans/2026-11-15-sau-eval5.md`.
