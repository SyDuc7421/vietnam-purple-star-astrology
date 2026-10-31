---
key: to_hop.thien_co_sat_tinh.tat_ach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thiên Cơ hãm ở Tật Ách gặp Dương Đà, Linh Hỏa: tay chân, mắt), tr.24 (bài ca Thiên Cơ: hãm gặp Dương Đà, Hỏa Linh có chuyện bất trắc); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes:
- 'tr.24: Thiên Cơ hãm gặp Thất Sát, Phá Quân, Kình Đà, Hỏa Linh bài ca nói có tai họa đổ máu bất ngờ.'
- 'tr.90: Thiên Cơ hãm ở Tật Ách gặp Kình Đà, Hỏa Linh sách cho tứ chi dễ suy bại, hay đau mắt.'
scope: tat_ach
when:
  all:
  - palace_has: thien_co
  - brightness_in: {star: thien_co, levels: [H]}
  - any:
    - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
    - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: mui, stars: {mui: ['thien_co:H', kinh_duong]}}
- {expect: true, at: suu, stars: {suu: ['thien_co:H'], ti: [hoa_tinh], mui: [linh_tinh]}, note: hai sát tinh chiếu về}
- {expect: false, at: ngo, stars: {ngo: ['thien_co:M', kinh_duong]}, note: Thiên Cơ miếu}
- {expect: false, at: suu, stars: {suu: ['thien_co:H'], mui: [linh_tinh]}, note: chỉ một sát tinh xung chiếu}
---
**Tính chất:** Thiên Cơ ở Tật Ách hãm (Sửu, Mùi, Dần) mà gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, sách nhắc tay chân và mắt; bài ca Thiên Cơ cũng nói hãm gặp sát dễ có chuyện bất ngờ gây thương tích. Theo thông lệ Thiên Cơ hành Mộc chủ gân, thần kinh, tay chân; sát tinh là va đập, nóng gấp.

**Biểu hiện:** Hay mỏi, tê tay chân, căng gân, chuột rút; dễ trầy xước, bong gân khi vận động mạnh hoặc làm việc tay chân. Mắt dễ mỏi, khô, đỏ khi làm việc lâu. Thần kinh nhạy: căng thẳng thì ngủ kém, nhức đầu. Lúc vội vàng, mệt mỏi là lúc dễ sơ suất nhất.

**Cần lưu ý:** Khởi động kỹ trước khi tập, dùng đồ bảo hộ khi làm việc với máy móc, dao kéo; cẩn thận khi đi lại, nhất là lúc gấp. Nghỉ mắt định kỳ khi làm việc với màn hình. Nên đi khám khi tay chân tê yếu hoặc mắt mờ kéo dài. Có Thiên Giải, Địa Giải, Giải Thần, Thiên Lương hội về thì nhẹ đi; thêm Thiên Hình thì càng nên cẩn thận vật sắc.
