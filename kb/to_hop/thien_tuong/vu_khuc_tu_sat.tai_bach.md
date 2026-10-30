---
key: to_hop.thien_tuong_vu_khuc_tu_sat.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (Thiên Tướng ở Tài Bạch cùng Vũ Khúc thêm Kình Đà, Hỏa Linh thì làm trăm nghề kiếm tiền); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has_all: [thien_tuong, vu_khuc]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: than, stars: {than: ['thien_tuong:M', vu_khuc, linh_tinh], dan: [kinh_duong]}}
- {expect: false, at: than, stars: {than: ['thien_tuong:M', vu_khuc, linh_tinh]}, note: chỉ một sát tinh}
---
**Tính chất:** Vũ Khúc là sao tài, Thiên Tướng là sao giữ ấn; đồng cung ở Dần, Thân trong Tài Bạch thì tiền đến từ năng lực quản lý và tay nghề. Thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì sách không cho là nghèo mà cho là phải làm cả trăm nghề mới ra tiền: tài khí mạnh nhưng bị sát tinh xé lẻ, không đi một đường thẳng.

**Biểu hiện:** Thu nhập từ nhiều nguồn cùng lúc: việc chính kèm làm thêm, buôn bán phụ, nhận gia công, làm dự án ngắn. Nhanh nhạy với cơ hội, dám làm việc vất vả, việc tay chân, kỹ thuật, cơ khí, vận chuyển. Tiền vào nhanh, ra cũng nhanh vì phải bỏ vốn liên tục cho việc mới. Kình Đà nhiều thì hay vướng cạnh tranh, công nợ; Hỏa Linh nhiều thì tiền đến từng đợt bất ngờ rồi lại hụt.

**Cần lưu ý:** Nên chọn một hai nguồn thu chính để đầu tư lâu dài thay vì dàn trải quá nhiều. Giữ sổ sách thu chi rõ ràng, tách vốn làm ăn với tiền sinh hoạt, có khoản dự phòng. Cẩn trọng khi góp vốn với người khác, xem kỹ hợp đồng. Có Lộc Tồn, Hóa Lộc hội về thì trăm nghề ấy gom lại thành của.
