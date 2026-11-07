---
key: to_hop.cu_mon_kinh_da.menh
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.34 (Cự Môn đi với Kình Dương, Đà La; Cự Môn gặp Dương Đà ở Mệnh thì ốm đau dai dẳng); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes:
- 'tr.34: Cự Môn đi với Kình Dương, Đà La sách đoán trai trộm cắp, gái đĩ điếm; ở Thân Mệnh thì ốm đau suốt đời.'
- 'tr.35: Cự Môn, Kình Dương, Đà La gặp thêm ác tinh sách dặn đề phòng nạn sông nước.'
scope: menh
when:
  all:
  - palace_has: cu_mon
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - tam_phuong_has_all: [kinh_duong, da_la]
tests:
- {expect: true, at: ty, stars: {ty: ['cu_mon:V'], ngo: [kinh_duong], thin: [da_la]}}
- {expect: true, at: tuat, stars: {tuat: ['cu_mon:H'], ngo: [kinh_duong], thin: [da_la]}, note: cả hai ở ngoài cung}
- {expect: true, at: dau, stars: {dau: ['cu_mon:M', kinh_duong]}, note: Kình Dương đồng cung}
- {expect: false, at: ty, stars: {ty: ['cu_mon:V'], ngo: [kinh_duong]}, note: thiếu Đà La, Kình Dương không đồng cung}
---
**Tính chất:** Cự Môn vốn chủ về lời nói và sự che khuất; Kình Dương làm cho cứng, Đà La làm cho dây dưa. Cự Môn gặp Kình Dương hoặc Đà La ở Mệnh, sách xếp vào thế xấu: lời ra dễ thành chuyện, việc làm dễ đi đường tắt, và thể trạng hay vướng bệnh vặt kéo dài. Cự Môn hãm thì nặng hơn; miếu vượng thì phần lớn chỉ còn ở tính nết.

**Biểu hiện:** Tính bướng, hay cãi tới cùng, lời nói sắc làm mất lòng người cả khi mình có lý. Dễ bị cuốn vào chuyện mập mờ về tiền, giấy tờ, hoặc chơi với bạn bè không rõ ràng rồi mang tiếng lây. Hay chần chừ, việc đang làm dở dang lâu. Sức khỏe không có bệnh nặng thì cũng hay mệt, ốm vặt dai dẳng, hồi phục chậm.

**Cần lưu ý:** Nên chọn việc minh bạch, giấy tờ rõ ràng, tránh các khoản lợi nhanh mà không rõ nguồn. Giữ nhịp ăn ngủ đều và đi khám khi mệt kéo dài. Có Hóa Lộc, Hóa Khoa, Lộc Tồn, Tả Phù, Hữu Bật hội về thì bớt nhiều; gặp thêm Hóa Kỵ, Địa Không, Địa Kiếp thì càng nên thận trọng.
