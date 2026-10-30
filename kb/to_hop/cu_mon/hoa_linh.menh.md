---
key: to_hop.cu_mon_hoa_linh.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.34 (Cự Môn gặp Hỏa Linh xung chiếu thêm Bạch Hổ hoặc sát tinh tụ ở tam hợp thì dễ gặp nạn lửa, bỏng); phần còn lại theo thông lệ']
book_notes:
- 'tr.34: sách đoán ắt bị hỏa ách, cháy nhà, bỏng.'
scope: menh
when:
  all:
  - palace_has: cu_mon
  - tam_phuong_has_all: [hoa_tinh, linh_tinh]
  - any:
    - tam_phuong_has_any: [bach_ho]
    - count_at_least: {stars: [kinh_duong, da_la, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: ty, stars: {ty: ['cu_mon:V'], ngo: [hoa_tinh, linh_tinh], than: [bach_ho]}}
- {expect: true, at: ty, stars: {ty: ['cu_mon:V', linh_tinh], ngo: [hoa_tinh, kinh_duong], thin: [da_la]}, note: sát tinh tụ thay cho Bạch Hổ}
- {expect: false, at: ty, stars: {ty: ['cu_mon:V'], ngo: [hoa_tinh, linh_tinh]}, note: thiếu Bạch Hổ và sát tinh}
---
**Tính chất:** Hỏa Tinh, Linh Tinh là hai sao lửa; Bạch Hổ chủ va chạm, tổn thương; Cự Môn che tối, dễ khuất tầm nhìn. Sách cho Cự Môn ở Mệnh bị Hỏa Linh chiếu, thêm Bạch Hổ hoặc nhiều sát tinh ở tam hợp, thì phải đề phòng chuyện lửa, nhiệt, bỏng. Cự Môn hãm thì càng nên để ý.

**Biểu hiện:** Tính nóng, làm nhanh, hay vội trong những việc cần cẩn thận như nấu nướng, điện, máy móc. Dễ có những va chạm nhỏ với lửa, nước sôi, đồ nóng; nhà ở có khi gặp sự cố điện, bếp. Tâm lý dễ bùng lên khi bị kích, nói lời nặng rồi khó rút lại.

**Cần lưu ý:** Nên chú ý an toàn trong nhà: kiểm tra dây điện, bếp ga, thiết bị nhiệt; trang bị bình chữa cháy nhỏ; tránh để trẻ nhỏ gần nguồn nhiệt. Làm việc với lửa, điện, hóa chất thì tuân thủ đúng quy trình. Có Thiên Lương, Hóa Khoa, Thiên Giải, Giải Thần hội về thì nhẹ đi; gặp thêm Thiên Hình thì nên càng cẩn thận.
