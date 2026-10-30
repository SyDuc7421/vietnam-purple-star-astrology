---
key: to_hop.tham_lang_hoa_linh.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.32–33 (Tham Lang gặp Hỏa Tinh, Linh Tinh là phú quý, ở tứ mộ càng hay), tr.52–53 (Hỏa Tinh, Linh Tinh gặp Tham Lang: uy danh; đắc địa thì giàu, hãm địa thì danh phận vất vả), tr.68, tr.146 (Tham Lang ở Mão, Dậu gặp Hỏa Tinh), tr.153–154, tr.165 (tứ mộ gặp Hỏa Linh có uy quyền, kỵ Kình Dương); sách dùng "Tham Hỏa", "Tham Linh" riêng từng sao nên chỉ cần một trong hai, đồng cung hoặc xung chiếu; phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: tham_lang
  - any:
    - palace_has_any: [hoa_tinh, linh_tinh]
    - doi_cung_has_any: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: thin, stars: {thin: ['tham_lang:V', 'hoa_tinh:D']}}
- {expect: true, at: tuat, stars: {tuat: ['tham_lang:V'], thin: ['linh_tinh:D']}, note: Linh Tinh xung chiếu}
- {expect: false, at: thin, stars: {thin: ['tham_lang:V'], than: ['hoa_tinh:H']}, note: Hỏa Tinh chỉ ở tam hợp}
---
**Tính chất:** Tham Lang gặp Hỏa Tinh hoặc Linh Tinh (đồng cung hay xung chiếu) là thế "Tham Hỏa", "Tham Linh" mà sách khen nhiều nhất cho sao này: tham vọng của Tham Lang được lửa của Hỏa, Linh thúc thành sức bứt phá. Ở tứ mộ (Thìn, Tuất, Sửu, Mùi) sách cho là có uy quyền, tiếng tăm. Hỏa Tinh, Linh Tinh đắc địa thì giàu sang rõ; hãm địa thì vẫn lên được nhưng danh phận vất vả hơn.

**Biểu hiện:** Người quyết đoán, dám làm, gặp thời thì phất nhanh; hợp môi trường cạnh tranh, cần ra quyết định gấp như kinh doanh, quản lý, ngành võ, kỹ thuật. Tuổi trẻ thường long đong, thử nhiều hướng; sách cho là khoảng cuối trung niên mới phát mạnh. Tính nóng, làm theo cảm hứng: lúc được thì rất được, lúc hỏng cũng nhanh.

**Cần lưu ý:** Thành quả đến nhanh nên dễ chủ quan; nên giữ phần tích lũy, không dồn hết vào một lần đánh cược. Sách nhắc tổ hợp này kỵ Kình Dương: hội thêm thì uy quyền giảm, dễ va chạm. Có Tả Phù, Hữu Bật, Hóa Lộc, Hóa Quyền thì thành quả bền hơn. Giữ bình tĩnh khi nóng giận để không phá cái đã gây dựng.
