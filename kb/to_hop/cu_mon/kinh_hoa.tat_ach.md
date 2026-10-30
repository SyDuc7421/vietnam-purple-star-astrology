---
key: to_hop.cu_mon_kinh_hoa.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Cự Môn ở Tật Ách thêm Kình Dương, Hỏa Tinh là bệnh do rượu và sắc dục); phần còn lại theo thông lệ']
book_notes:
- 'tr.90: sách cho bệnh do tửu sắc gây ra.'
scope: tat_ach
when:
  all:
  - palace_has: cu_mon
  - tam_phuong_has_any: [kinh_duong]
  - tam_phuong_has_any: [hoa_tinh]
tests:
- {expect: true, at: ngo, stars: {ngo: ['cu_mon:V', kinh_duong], dan: ['hoa_tinh:M']}}
- {expect: false, at: ngo, stars: {ngo: ['cu_mon:V', kinh_duong], dan: ['linh_tinh']}, note: Linh Tinh thay vì Hỏa Tinh}
---
**Tính chất:** Kình Dương chủ cứng, tổn thương; Hỏa Tinh chủ nóng, bốc. Gặp Cự Môn ở Tật Ách, sách cho bệnh thường đến từ lối sống: rượu bia, ăn uống, thức khuya, chuyện ham vui. Cự Môn hãm thì dễ thành thói quen khó bỏ; miếu vượng thì biết dừng sớm hơn.

**Biểu hiện:** Hay nóng trong, nổi mụn nhọt, nhiệt miệng, dạ dày, gan dễ mệt sau những đợt tiệc tùng. Thói quen uống rượu, cà phê, thuốc lá nếu có thì khó giảm. Sinh hoạt không đều làm sức khỏe đi xuống từ từ mà bản thân ít để ý; đến khi thấy rõ thì đã kéo dài.

**Cần lưu ý:** Nên tự đặt giới hạn rượu bia, giữ giờ ngủ, ăn uống thanh đạm hơn trong những giai đoạn bận rộn. Khám sức khỏe tổng quát định kỳ, nhất là gan, dạ dày, huyết áp. Có Thiên Lương, Thiên Giải, Hóa Khoa hội về thì giữ mình tốt hơn; thêm Đà La, Hóa Kỵ thì càng nên điều độ.
