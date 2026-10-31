---
key: to_hop.thai_am_thai_duong_tu_sat.tat_ach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thái Âm cùng Thái Dương thêm Kình Đà, Hỏa Linh thì đau mắt; Thái Dương cùng Thái Âm thêm Tứ Sát thì mắt bị thương hoặc mờ); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: tat_ach
when:
  all:
  - palace_has_all: [thai_am, thai_duong]
  - tam_phuong_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
tests:
- {expect: true, at: suu, stars: {suu: ['thai_am:V', 'thai_duong:H', 'da_la:D']}}
- {expect: true, at: mui, stars: {mui: ['thai_am:D', 'thai_duong:D'], hoi: ['hoa_tinh:H']}}
- {expect: false, at: suu, stars: {suu: ['thai_am:V', 'thai_duong:H']}, note: không có sát tinh}
---
**Tính chất:** Thái Dương và Thái Âm là hai sao chủ đôi mắt (Thái Dương mắt trái, Thái Âm mắt phải theo thông lệ). Hai sao đồng cung ở Sửu, Mùi thì một sáng một tối, ánh sáng chia đôi. Thêm Kình Dương, Đà La, Hỏa Tinh hay Linh Tinh thì sách nói rõ: mắt dễ đau, dễ bị tổn thương hoặc nhìn mờ. Càng nhiều sát tinh hội về càng rõ.

**Biểu hiện:** Mắt là điểm cần giữ nhất: hay mỏi, khô, đỏ, chảy nước khi gió bụi; thị lực giảm sớm, có thể chênh lệch giữa hai mắt. Với Kình Dương, Đà La nên đề phòng va chạm vào vùng mặt, mắt; với Hỏa Tinh, Linh Tinh thì hay nóng mắt, viêm, mất ngủ. Ngoài mắt còn hay nhức đầu, lúc nóng lúc lạnh trong người.

**Cần lưu ý:** Nên đeo kính bảo hộ khi làm việc có bụi, mạt, hóa chất; đeo kính râm khi nắng; nghỉ mắt định kỳ khi dùng màn hình. Khám mắt định kỳ và đi khám ngay khi đau, đỏ, mờ kéo dài. Có Hóa Khoa, Thiên Giải, Địa Giải hội về thì nhẹ đi.
