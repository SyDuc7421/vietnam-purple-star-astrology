---
key: to_hop.thien_tuong_liem_trinh_tu_sat.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.77 (Thiên Tướng ở Thiên Di cùng Liêm Trinh thêm Kình Đà, Hỏa Linh chiêu thị phi); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has_all: [thien_tuong, liem_trinh]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: ty, stars: {ty: ['thien_tuong:V', liem_trinh, da_la], thin: [hoa_tinh]}}
- {expect: false, at: ty, stars: {ty: ['thien_tuong:V', liem_trinh, da_la]}, note: chỉ một sát tinh}
- {expect: false, at: ti, stars: {ti: ['thien_tuong:D', da_la], dau: [hoa_tinh]}, note: không có Liêm Trinh đồng cung}
---
**Tính chất:** Thiên Tướng ở Thiên Di vốn tốt: ra ngoài có người đề bạt, nâng đỡ. Đi cùng Liêm Trinh (Tý, Ngọ) mà thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì sách cho là ra ngoài chuốc thị phi: tính kỷ cương của Liêm Trinh cộng sự cứng, nóng của sát tinh làm cái uy của Thiên Tướng thành dễ đụng chạm.

**Biểu hiện:** Ở môi trường lạ, nơi công cộng, trong giao dịch với người ngoài hay bị hiểu lầm, bị nói ra nói vào, bị lôi vào tranh cãi không phải của mình. Đứng ra phân xử, bênh vực người khác dễ thành bị trách ngược. Đi công tác, làm việc xa nhà hay gặp chuyện trục trặc giấy tờ, quy định địa phương, va chạm khi tham gia giao thông. Danh tiếng bên ngoài lên xuống theo lời đồn hơn là theo việc mình làm.

**Cần lưu ý:** Ở chỗ lạ nên nói ít, quan sát trước; tránh tranh cãi tay đôi nơi đông người và tránh can thiệp chuyện không liên quan. Tìm hiểu kỹ luật lệ, thủ tục nơi đến. Đi lại cẩn thận, không vội. Có Hóa Khoa, Thiên Khôi, Thiên Việt hay Tả Phù, Hữu Bật hội về thì có người đứng ra minh oan, thị phi tan nhanh.
