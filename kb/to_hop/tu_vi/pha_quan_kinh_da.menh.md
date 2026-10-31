---
key: to_hop.tu_vi_pha_quan_kinh_da.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.22 (Tử Vi, Vũ Khúc, Phá Quân hội Dương Đà); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes:
- 'tr.22: Tử Vi, Vũ Khúc, Phá Quân hội Dương Đà, sách đoán người ưa gây rối, phản bội.'
- 'tr.22: Tử Vi đi với Phá Quân mà thiếu Tả Hữu, cát tinh, sách gọi là hạng ác bá cường hào.'
scope: menh
when:
  all:
  - palace_has: tu_vi
  - tam_phuong_has_any: [pha_quan]
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - tam_phuong_has_all: [kinh_duong, da_la]
tests:
- {expect: true, at: suu, stars: {suu: ['tu_vi:V', 'pha_quan:V', kinh_duong]}}
- {expect: false, at: suu, stars: {suu: ['tu_vi:V', 'pha_quan:V'], mao: [kinh_duong]}, note: Kình Dương ở ngoài tam phương}
- {expect: false, at: ngo, stars: {ngo: ['tu_vi:M', kinh_duong]}, note: không có Phá Quân trong tam phương}
---
**Tính chất:** Khi Phá Quân nằm trong tam phương của Tử Vi thì Vũ Khúc cũng luôn có mặt (Vũ Khúc cố định ở tam hợp của Tử Vi): bộ ba mạnh về quyết đoán, đổi mới và tiền bạc. Thêm Kình Dương, Đà La thì sức phá lấn sức giữ. Sách cho rằng người này hợp buôn bán, làm ăn hơn là giữ chức vị.

**Biểu hiện:** Khó ngồi yên trong khuôn khổ, thích tự quyết, dễ bất đồng với cấp trên; có lúc đổi phe, đổi hướng đột ngột khiến người khác cho là thiếu kiên định. Trong bộ máy lớn hay va chạm, bị xem là gây xáo trộn; khi tự kinh doanh thì cái gan, cái nhanh lại thành lợi thế. Tiền vào nhiều, hao cũng nhiều, thích đánh nhanh rút nhanh.

**Cần lưu ý:** Giữ chữ tín với người cùng làm, cam kết bằng văn bản rõ ràng; trước khi đổi hướng nên nói rõ với các bên. Có Tả Phù, Hữu Bật, Hóa Khoa thì tính bớt gắt, dễ được tin; thêm Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì càng nên cẩn trọng khi hợp tác, cho vay.
