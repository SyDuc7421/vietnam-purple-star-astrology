---
key: to_hop.vu_khuc_tu_sat.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thiên Tướng hoặc Thất Sát cùng Vũ Khúc thêm Tứ Sát dễ tổn thương tay chân); phần còn lại theo thông lệ']
book_notes:
- 'tr.90: Vũ Khúc cùng Thất Sát thêm Tứ Sát sách đoán tàn thương tay chân.'
scope: tat_ach
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [that_sat, thien_tuong]
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
tests:
- {expect: true, at: dan, stars: {dan: ['vu_khuc:V', 'thien_tuong:M', da_la]}}
- {expect: false, at: dan, stars: {dan: ['vu_khuc:V', 'thien_tuong:M']}, note: không có sát tinh đồng cung}
- {expect: false, at: suu, stars: {suu: ['vu_khuc:M', 'tham_lang:M', da_la]}, note: cùng Tham Lang}
---
**Tính chất:** Vũ Khúc hành kim, chủ về xương cốt, va chạm, vật sắc. Khi đi cùng Thất Sát (Mão, Dậu) hoặc Thiên Tướng (Dần, Thân) mà có Kình Dương, Đà La, Hỏa Tinh hoặc Linh Tinh đồng cung, sách nói rõ là tay chân dễ bị thương.

**Biểu hiện:** Tay chân là chỗ cần giữ nhất: dễ đứt tay, trật khớp, bong gân, va đập khi làm việc với dụng cụ, máy móc hoặc khi chơi thể thao mạnh. Có thể có sẹo ở tay, chân từ nhỏ. Kình Dương thì do vật sắc, va chạm; Đà La thì đau dai dẳng ở khớp; Hỏa Tinh, Linh Tinh thì do bỏng, nóng hoặc chấn thương bất ngờ. Đi cùng Thất Sát thường rõ hơn Thiên Tướng.

**Cần lưu ý:** Nên dùng đồ bảo hộ khi làm việc tay chân, khởi động kỹ trước khi vận động, cẩn thận khi tham gia giao thông. Thấy đau khớp, sưng kéo dài thì đi khám sớm. Có Thiên Phủ, Lộc Tồn, Thiên Khôi, Thiên Việt hội về thì nhẹ đi.
