---
key: to_hop.thien_dong_cu_mon_sat.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Thiên Đồng cùng Cự Môn ở Phu Thê thêm sát tinh thì vợ chồng khắc); phần còn lại theo thông lệ']
book_notes:
- 'tr.82: Thiên Đồng, Cự Môn ở Phu Thê thêm sát tinh sách đoán vợ chồng khắc nhau.'
scope: phu_the
when:
  all:
  - palace_has: [thien_dong, cu_mon]
  - tam_phuong_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {expect: true, at: suu, stars: {suu: ['thien_dong:H', 'cu_mon:H'], mui: [dia_kiep]}}
- {expect: false, at: suu, stars: {suu: ['thien_dong:H', 'cu_mon:H']}, note: không có sát tinh}
---
**Tính chất:** Thiên Đồng cùng Cự Môn ở Phu Thê (Sửu, Mùi): một sao hiền, ngại va chạm; một sao chủ lời nói, nghi ngờ, thị phi. Không có sát thì chỉ là hay cằn nhằn; thêm sát tinh hội về thì sách cho là vợ chồng xung khắc, khó hòa.

**Biểu hiện:** Mâu thuẫn chủ yếu qua lời nói: một câu nói vô ý thành chuyện lớn, nhắc đi nhắc lại chuyện cũ, nghi ngờ nhau vì những chuyện nhỏ. Người phối ngẫu có thể nói nhiều, hay phàn nàn hoặc giữ ý không nói ra. Người ngoài, họ hàng dễ xen vào làm rối thêm. Có giai đoạn lạnh nhạt, mỗi người một việc, ít chia sẻ.

**Cần lưu ý:** Giữ lời khi bực, không nói lúc nóng giận; nói thẳng vấn đề thay vì bóng gió. Tránh để người thứ ba chen vào chuyện hai người, kể cả người thân. Khi bế tắc, có thể nhờ người tin cậy hoặc chuyên gia tư vấn lắng nghe. Có Hóa Lộc, Hóa Khoa, Thiên Lương hội về thì bớt gay gắt; có Hóa Kỵ thì nên đặc biệt cẩn trọng lời nói.
