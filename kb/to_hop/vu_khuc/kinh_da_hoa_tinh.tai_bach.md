---
key: to_hop.vu_khuc_kinh_da_hoa_tinh.tai_bach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.27 (Vũ Khúc gặp Kình Dương, Đà La thêm Hỏa Tinh, họa vì tiền), tr.80 (Dương Đà, Linh Hỏa thì tiền khó tụ); phần còn lại theo thông lệ']
book_notes:
- 'tr.27: Vũ Khúc hội Kình Dương, Đà La thêm Hỏa Tinh sách đoán vì tiền mà mất mạng.'
scope: tai_bach
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [kinh_duong, da_la]
  - tam_phuong_has_any: [hoa_tinh]
tests:
- {expect: true, at: tuat, stars: {tuat: ['vu_khuc:M', da_la], ngo: [hoa_tinh]}}
- {expect: false, at: tuat, stars: {tuat: ['vu_khuc:M', da_la]}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Vũ Khúc ở Tài Bạch là sao chủ tiền. Kình Dương hoặc Đà La đồng cung, thêm Hỏa Tinh hội về, là Kình Dương hoặc Đà La thêm Hỏa Tinh vây sao tài. Sách đánh giá rất nặng: tai họa đến vì chính đồng tiền. Vũ Khúc càng mạnh thì tham vọng tiền càng lớn, rủi ro cũng lớn theo.

**Biểu hiện:** Tiền kiếm được nhưng khó tụ, lúc vào lúc ra thất thường. Dễ vướng tranh chấp, đòi nợ, kiện cáo về tiền, hoặc làm ăn trong môi trường nhiều va chạm. Kình Dương thì mất tiền vì cạnh tranh, đối đầu; Đà La thì vì dây dưa, nợ đọng; Hỏa Tinh thì vì quyết định nóng vội.

**Cần lưu ý:** Tránh các việc kiếm tiền có yếu tố nguy hiểm hoặc mập mờ pháp lý. Khi có tranh chấp nên hòa giải, nhờ người hiểu luật tư vấn thay vì đối đầu. Giữ khoản dự phòng, không cho vay lớn. Có Lộc Tồn, Hóa Lộc, Thiên Phủ hội về thì có chỗ giữ của.
