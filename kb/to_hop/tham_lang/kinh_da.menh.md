---
key: to_hop.tham_lang_kinh_da.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.32 (Tham Lang hội Dương Đà thành người phong lưu), tr.33 (ở Tý, Hợi gặp Kình Đà gọi là đào hoa trôi dạt; có cát tinh thì phong nhã; Đà La ở Dần là người phong lưu), tr.51 (Đà La cùng Tham Lang vì tửu sắc mà hao sức), tr.68 (Tham Lang đồng cung Kình Dương thêm Đà La, sát tinh thì khốn khó), tr.159 (Kình Dương cùng Tham Lang ở Dần: thông minh, hào hoa); Kình Dương, Đà La không bao giờ cùng tam phương nên xét đồng cung một trong hai; phần còn lại theo thông lệ']
book_notes:
- 'tr.33: Tham Lang gặp Kình Đà ở Tý, Hợi sách gọi "phiếm thủy đào hoa", nam nữ đều mê sắc mê rượu.'
- 'tr.68: Tham Lang thủ Mệnh đồng cung Kình Dương thêm Đà La, sát tinh thì sách đoán cuộc sống khốn cùng.'
- 'tr.164: phú nôm cho Tham Lang, Đà La ở Dần là trụy lạc.'
scope: menh
when:
  all:
  - palace_has: tham_lang
  - palace_has_any: [kinh_duong, da_la]
tests:
- {expect: true, at: dan, stars: {dan: ['tham_lang:D', 'da_la:H']}}
- {expect: true, at: ty, stars: {ty: ['tham_lang:V', 'kinh_duong:H']}}
- {expect: false, at: dan, stars: {dan: ['tham_lang:D'], than: ['da_la:H']}, note: Đà La chỉ xung chiếu}
---
**Tính chất:** Tham Lang thủ Mệnh có Kình Dương hoặc Đà La đồng cung. Sách gọi đây là người phong lưu: đào hoa của Tham Lang gặp cái gai góc, liều lĩnh của Kình, Đà thành ham vui, ham cảm giác mạnh. Ở Dần sách cho là thông minh, hào hoa; ở Tý, Hợi thì gọi là "đào hoa trôi dạt", dễ sa vào rượu chè, tình ái. Có nhiều cát tinh thì thành người phong nhã.

**Biểu hiện:** Duyên dáng, giỏi giao tiếp, thích tiệc tùng, du lịch, thú chơi; nhiều mối quan hệ tình cảm. Tính lúc mềm lúc cứng: ham thì làm tới, chán thì bỏ ngang. Dễ tiêu tiền cho thú vui, dễ bị bạn bè rủ rê. Sách nhắc Đà La đi cùng Tham Lang thì vì rượu, sắc mà hao sức.

**Cần lưu ý:** Nên đặt giới hạn rõ cho rượu bia, cờ bạc, những cuộc vui kéo dài; giữ chừng mực trong quan hệ tình cảm. Thêm Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì cuộc sống dễ chật vật, nên giữ nghề vững và một khoản dự phòng. Có Tả Phù, Hữu Bật, Hóa Khoa thì cái phong lưu chuyển thành tài giao tế, nghệ thuật.
