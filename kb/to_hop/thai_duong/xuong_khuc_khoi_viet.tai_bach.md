---
key: to_hop.thai_duong_xuong_khuc_khoi_viet.tai_bach
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.25 (lời Hi Di: Thái Dương ở Quan Lộc hay Tài Bạch được Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt tam hợp chiếu về thì giàu sang lớn); điều kiện: có văn tinh và quý nhân tinh trong tam phương; phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: tai_bach
when:
  all:
  - palace_has: thai_duong
  - brightness_in: {star: thai_duong, levels: [M, V]}
  - tam_phuong_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_any: [thien_khoi, thien_viet]
tests:
- {expect: true, at: mao, stars: {mao: ['thai_duong:V'], hoi: [van_khuc], mui: [thien_viet]}}
- {expect: true, at: ti, stars: {ti: ['thai_duong:M', thien_viet], dau: [van_xuong]}}
- {expect: false, at: mao, stars: {mao: ['thai_duong:V'], hoi: [van_khuc]}, note: thiếu Thiên Khôi, Thiên Việt}
- {expect: false, at: tuat, stars: {tuat: ['thai_duong:H'], dan: [van_khuc], ngo: [thien_viet]}, note: Thái Dương hãm}
---
**Tính chất:** Thái Dương ở Tài Bạch là tiền đến từ danh tiếng và công sức làm việc công khai. Văn Xương, Văn Khúc (học vấn, giấy tờ) cùng Thiên Khôi, Thiên Việt (quý nhân, cơ hội được nâng đỡ) chiếu về thì sách cho là thế giàu sang lớn. Thái Dương miếu vượng thì nguồn tiền rộng và bền; hãm thì vẫn có quý nhân nhưng tiền vào phải qua nhiều bước.

**Biểu hiện:** Thu nhập gắn với chuyên môn và uy tín: lương, thưởng theo vị trí, phí tư vấn, bản quyền, dự án do người có thẩm quyền giao. Hay được giới thiệu việc tốt, được người đi trước kéo vào cơ hội làm ăn. Tiền thường lên theo bậc thang khi đạt thêm bằng cấp, chức danh. Tiêu tiền rộng rãi, chi cho học hành, sách vở, quan hệ nhiều.

**Cần lưu ý:** Nguồn tiền dựa vào danh và người nâng đỡ, nên giữ chữ tín và rõ ràng giấy tờ khi nhận việc. Có thể dành một phần thu nhập cho khoản dự phòng thay vì chi hết vào giao tế. Có Hóa Lộc, Lộc Tồn hội về thì càng dày; gặp Địa Không, Địa Kiếp, Hóa Kỵ thì tiền dễ đến rồi đi, nên cẩn trọng khi cho vay, bảo lãnh.
