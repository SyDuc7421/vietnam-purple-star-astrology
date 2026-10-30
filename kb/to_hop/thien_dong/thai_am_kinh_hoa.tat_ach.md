---
key: to_hop.thien_dong_thai_am_kinh_hoa.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thiên Đồng ở Tật Ách ít tật bệnh; cùng Thái Âm gặp Kình Dương, Hỏa Tinh thì bệnh về huyết khí); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has: [thien_dong, thai_am]
  - palace_has_any: [kinh_duong, hoa_tinh]
  - tam_phuong_has_all: [kinh_duong, hoa_tinh]
tests:
- {expect: true, at: ty, stars: {ty: ['thien_dong:V', 'thai_am:M', kinh_duong], thin: [hoa_tinh]}}
- {expect: false, at: ty, stars: {ty: ['thien_dong:V', 'thai_am:M', kinh_duong]}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Thiên Đồng, Thái Âm đều thuộc thủy, chủ phần âm, nước và máu trong cơ thể; bình thường cho thể trạng hiền, ít bệnh. Kình Dương (tổn thương, cắt) và Hỏa Tinh (nóng, viêm) chen vào thì thủy bị hỏa đốt: sách cho là bệnh về khí huyết. Ở Ngọ cả hai chính tinh hãm thì dễ thấy hơn ở Tý.

**Biểu hiện:** Có thể là huyết áp lên xuống, thiếu máu, chóng mặt khi đứng dậy nhanh, tay chân lạnh, nóng trong, nổi mụn, chảy máu cam hay vết thương lâu lành. Phụ nữ dễ có kinh nguyệt không đều. Cơ thể phản ứng mạnh khi thức khuya, căng thẳng, ăn đồ cay nóng nhiều.

**Cần lưu ý:** Nên để ý các dấu hiệu về máu, huyết áp và đi khám, xét nghiệm định kỳ, nhất là khi mệt kéo dài hoặc chóng mặt nhiều lần. Ngủ đủ, uống đủ nước, hạn chế đồ cay nóng, rượu bia. Cẩn thận khi dùng dao kéo, làm việc gần lửa, nhiệt. Có Thiên Lương, Hóa Khoa, Lộc Tồn hội về thì nhẹ đi.
