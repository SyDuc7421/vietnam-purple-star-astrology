---
key: to_hop.thien_luong_sat_tinh.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Thiên Lương ở Phu Thê gặp Kình Đà, Linh Hỏa, Không Kiếp thì lục đục); phần còn lại theo thông lệ']
scope: phu_the
when:
  all:
  - palace_has: thien_luong
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: than, stars: {than: ['thien_luong:V', 'thien_dong:M', da_la], dan: [hoa_tinh]}}
- {expect: false, at: than, stars: {than: ['thien_luong:V', 'thien_dong:M', da_la]}, note: chỉ một sát tinh}
- {expect: false, at: than, stars: {than: ['thien_luong:V', 'thien_dong:M'], dan: [hoa_tinh], ty: [da_la]}, note: sát tinh không ở trong cung}
---
**Tính chất:** Thiên Lương ở Phu Thê thường cho người phối ngẫu hiền, chín chắn, hai bên có ý che chở nhau. Có sát tinh đóng tại cung, thêm sát tinh khác hội về, sách nói là lục đục: cái tốt vẫn còn nhưng đời sống chung nhiều va chạm. Thiên Lương hãm thì xa cách rõ hơn; miếu vượng thì chủ yếu là cãi vã rồi làm lành.

**Biểu hiện:** Hai người cùng có tính "đúng sai rõ ràng", dễ thành tranh luận ai phải ai trái. Một bên hay lo, hay dạy bảo, bên kia thấy bị kiểm soát. Kình Dương, Hỏa Tinh làm lời qua tiếng lại gay gắt; Đà La, Linh Tinh làm bực bội âm ỉ, giận dai; Địa Không, Địa Kiếp làm có giai đoạn lạnh nhạt, mỗi người một hướng, hoặc kế hoạch chung (nhà, con, tài chính) dở dang.

**Cần lưu ý:** Nên tách chuyện đúng sai khỏi chuyện tình cảm, nói về cảm nhận thay vì phán xét. Thống nhất sớm các việc lớn chung như tiền bạc, nơi ở. Khi căng thẳng, có thể tạm dừng rồi nói lại sau. Có Thiên Đồng, Hóa Khoa, Tả Phù, Hữu Bật hội về thì hòa khí dễ giữ; tìm hiểu kỹ trước khi cùng ký các giấy tờ tài sản.
