---
key: to_hop.thien_phu_tu_sat.menh
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.30 (Thiên Phủ chế Kình Đà, hóa Hỏa Linh; gặp Tứ Sát thành cô lập), tr.67 (Hỏa Linh Dương Đà hội tam phương thì đời lận đận); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes:
- 'tr.67: Thiên Phủ thủ Mệnh bị Hỏa Linh, Dương Đà vây ở tam phương sách cho là người gian trá, đời lận đận.'
- 'tr.30: Thiên Phủ rơi vào Không Vong, Tứ Sát thì thành kẻ bị cô lập.'
scope: menh
when:
  all:
  - {palace_has: thien_phu}
  - any:
    - tam_phuong_has_all: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: false, at: suu, stars: {suu: ['thien_phu:M', da_la]}, note: Thiên Phủ chế phục được một sát tinh đơn lẻ}
- {expect: true, at: suu, stars: {suu: ['thien_phu:M', hoa_tinh], mui: [linh_tinh]}, note: Linh Tinh xung chiếu}
- {expect: true, at: suu, stars: {suu: ['thien_phu:M'], ti: [da_la], mui: [kinh_duong]}, note: Kình Dương, Đà La ở tam phương}
- {expect: false, at: suu, stars: {suu: ['thien_phu:M', hoa_tinh]}, note: thiếu Linh Tinh}
- {expect: false, at: suu, stars: {suu: [da_la, hoa_tinh, linh_tinh]}, note: không có Thiên Phủ}
---
**Tính chất:** Thiên Phủ là sao kho lộc, tính ôn hòa; sách cho sao này chế bớt được Kình Dương, Đà La và hóa giải phần nào Hỏa Tinh, Linh Tinh. Nhưng khi các sát tinh ấy cùng hội về Mệnh thì cái kho bị vây: sách cho là đời nhiều lận đận, dễ thành người đứng riêng một mình. Thiên Phủ miếu vượng thì vẫn giữ được nền; đắc, bình thì chịu ảnh hưởng rõ hơn.

**Biểu hiện:** Bản tính vẫn thận trọng, thích giữ của, nhưng dưới áp lực dễ chuyển sang thế phòng thủ: tính toán kỹ quá mức, giữ ý, nói nửa chừng, khiến người khác thấy khó đoán, có khi bị cho là khéo léo quá đà. Việc gì cũng hay phải tự gánh, thành quả đến chậm, lắm lần làm lại từ đầu. Quan hệ dễ thưa dần vì ngại tin người, có cảm giác đứng một mình giữa tập thể. Tiền kiếm được nhưng hay hao vì chuyện bất ngờ hoặc vì người quanh mình.

**Cần lưu ý:** Minh bạch trong cách làm và lời nói giúp giữ lòng tin, tránh mang tiếng toan tính. Nên có vài người đáng tin để chia sẻ thay vì ôm hết. Có Tả Phù, Hữu Bật, Hóa Khoa, Lộc Tồn hội về thì đỡ nhiều; thêm Địa Không, Địa Kiếp hoặc Hóa Kỵ thì vất vả hơn.
