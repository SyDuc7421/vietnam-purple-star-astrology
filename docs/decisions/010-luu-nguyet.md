# 010 — Lưu nguyệt: tháng Giêng tại lưu Đẩu Quân

- Trạng thái: **tạm chốt** (Claude, 2026-11-12, người dùng yêu cầu "tiếp tục" sau khi nêu câu hỏi) · chờ người dùng xác nhận

## Bối cảnh
Các bài luận trả phí đều có phần tháng (docs/research/2026-11-12-engine-luan-giai-co-phi.md). Tử Vi Đẩu Số Toàn Thư không ghi cách khởi lưu nguyệt, chỉ nói Đẩu Quân "coi về nguyệt lệnh" (part-04). Lasotuvi đã an Đẩu Quân gốc: `dichCung(chiNam, -tháng sinh + giờ sinh)` = từ Thái Tuế năm sinh đếm nghịch tới tháng sinh, rồi thuận tới giờ sinh.

## Quyết định
Tháng Giêng của năm xem đặt tại **lưu Đẩu Quân**: cùng công thức, thay Thái Tuế năm sinh bằng Thái Tuế năm xem. Các tháng sau đếm thuận một cung một tháng. Tháng nhuận theo tháng trước nó (không có cung riêng). Chỉ là fact (`f.han.luu_nguyet.<1..12>`), không thêm sao vào Chart nên golden không đổi.

## Phương án khác (chưa dùng)
Một số tài liệu Việt khởi từ **cung tiểu hạn** thay vì Thái Tuế, cùng cách đếm. Muốn đổi: thay `year_branch` bằng `tieu_han["branch"]` ở `facts.py` (một dòng), tăng `ENGINE_VERSION`.
