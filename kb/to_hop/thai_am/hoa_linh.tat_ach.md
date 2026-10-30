---
key: to_hop.thai_am_hoa_linh.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.31 (Thái Âm hãm ở Tật Ách gặp Hỏa Linh hay gặp tai nạn); phần còn lại theo thông lệ']
book_notes:
- 'tr.31: Thái Âm hãm ở Tật Ách gặp Hỏa Linh sách đoán hay gặp tai nạn.'
scope: tat_ach
when:
  all:
  - palace_has: thai_am
  - brightness_in: {star: thai_am, levels: [H]}
  - palace_has_any: [hoa_tinh, linh_tinh]
  - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: ti, stars: {ti: ['thai_am:H', 'linh_tinh:D'], dau: ['hoa_tinh:B']}}
- {expect: false, at: ti, stars: {ti: ['thai_am:H', 'linh_tinh:D']}, note: thiếu Hỏa Tinh}
- {expect: false, at: hoi, stars: {hoi: ['thai_am:M', 'hoa_tinh:H'], mao: ['linh_tinh:D']}, note: Thái Âm miếu, sách chỉ nói khi hãm}
---
**Tính chất:** Thái Âm thuộc Thủy, hãm thì phần âm huyết vốn đã yếu. Hỏa Tinh, Linh Tinh là hai sao lửa, nóng và gấp; gặp nhau trên Thái Âm hãm ở Tật Ách thì sách cho là hay gặp rủi ro bất ngờ. Ý chính là thủy yếu bị lửa đốt: cơ thể dễ nóng trong, thần kinh căng và người hay vội.

**Biểu hiện:** Dễ có những va chạm nhỏ trong sinh hoạt: bỏng do nước sôi, bếp, đồ điện; trầy xước khi vội vàng; té ngã lúc mệt hay thiếu ngủ. Hay nóng trong, nổi mụn, khô mắt, mất ngủ, hồi hộp khi căng thẳng. Bệnh thường đến nhanh, sốt cao rồi lui, ít khi âm ỉ.

**Cần lưu ý:** Nên cẩn thận với lửa, điện, nước nóng và khi điều khiển xe lúc mệt; giữ nhịp làm việc vừa phải, tránh làm nhiều việc cùng lúc trong trạng thái gấp gáp. Uống đủ nước, ngủ đủ, đi khám khi sốt hoặc mất ngủ kéo dài. Có Thiên Giải, Địa Giải, Giải Thần, Hóa Khoa hội về thì phần này nhẹ đi; thêm Kình Dương, Đà La thì nên để ý cả mắt.
