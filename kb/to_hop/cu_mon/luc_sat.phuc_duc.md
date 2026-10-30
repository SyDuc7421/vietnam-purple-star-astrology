---
key: to_hop.cu_mon_luc_sat.phuc_duc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.84 (Cự Môn ở Phúc Đức lao lực không yên; gặp Kình Dương, Đà La, Linh Tinh, Hỏa Tinh, Địa Không, Địa Kiếp thì đời hay lo); phần còn lại theo thông lệ']
scope: phuc_duc
when:
  all:
  - palace_has: cu_mon
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: hoi, stars: {hoi: ['cu_mon:V', da_la], ti: [dia_khong]}}
- {expect: false, at: hoi, stars: {hoi: ['cu_mon:V', da_la]}, note: chỉ một sát tinh}
---
**Tính chất:** Cự Môn ở Phúc Đức vốn đã chủ lao lực, ít yên. Có sát tinh tại cung, thêm sát tinh hội về, sách cho cả đời hay lo: tâm trí như luôn có việc treo lơ lửng. Cự Môn hãm thì rõ hơn; miếu vượng thì lo nhiều mà vẫn làm được việc.

**Biểu hiện:** Lo trước, lo sau, lo cho người nhà, lo chuyện tiền, chuyện sức khỏe; ít khi tận hưởng trọn một kỳ nghỉ. Dễ mất ngủ, căng cơ, mệt mỏi vì căng thẳng. Trong họ hàng hay có chuyện bất hòa, tranh chấp làm mình phải bận lòng. Có xu hướng ôm việc của người khác vào mình.

**Cần lưu ý:** Nên tách bạch việc của mình và việc của người khác, học cách từ chối. Giữ giờ ngủ, vận động nhẹ mỗi ngày, có khoảng thời gian không điện thoại. Khi lo âu kéo dài ảnh hưởng ăn ngủ thì nên tìm người có chuyên môn hỗ trợ. Có Thiên Lương, Thiên Đồng, Hóa Khoa, Thiên Giải hội về thì nhẹ lòng hơn; thêm Hóa Kỵ thì càng nên chia sẻ thay vì giữ kín.
