---
key: to_hop.tham_lang_kinh_da.tat_ach
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.32 (Tham Lang bị Dương Đà xung phá có bệnh trĩ), tr.51 (Đà La cùng Tham Lang vì tửu sắc mà sinh bệnh), tr.90 (Vũ Khúc đồng cung Tham Lang hãm thêm Tứ Sát ở Tật Ách: trĩ, nhọt); "xung phá" xét đồng cung hoặc xung chiếu; phần còn lại theo thông lệ']
book_notes: ['tr.51: Đà La đi cùng Tham Lang vì tửu sắc đến nỗi lao bệnh']
scope: tat_ach
when:
  all:
  - palace_has: tham_lang
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - doi_cung_has_any: [kinh_duong, da_la]
tests:
- {expect: true, at: ngo, stars: {ngo: ['tham_lang:V'], ty: ['kinh_duong:H']}, note: Kình Dương xung chiếu}
- {expect: true, at: hoi, stars: {hoi: ['tham_lang:H', 'liem_trinh:H', 'da_la:H']}}
- {expect: false, at: ngo, stars: {ngo: ['tham_lang:V'], tuat: ['da_la:D']}, note: Đà La chỉ ở tam hợp}
---
**Tính chất:** Tham Lang ở Tật Ách thiên về các chuyện do ăn uống, tửu sắc, sinh hoạt thất thường. Kình Dương, Đà La đồng cung hoặc xung chiếu là thế sách gọi "Dương Đà xung phá": dễ mắc bệnh trĩ. Đà La đi cùng Tham Lang thì sách còn nhắc hao sức vì rượu, sắc.

**Biểu hiện:** Vùng hậu môn, trực tràng là chỗ yếu: dễ trĩ, táo bón, nóng trong, mụn nhọt, nhất là khi ngồi lâu, ăn cay, uống rượu. Thức khuya, tiệc tùng nhiều thì sức xuống rõ, lâu hồi phục. Có thể có vết thương nhỏ do va quẹt khi chơi thể thao, đi lại. Tham Lang hãm thì dễ thấy hơn; miếu vượng thường nhẹ.

**Cần lưu ý:** Nên ăn nhiều rau, uống đủ nước, hạn chế rượu bia và đồ cay; đứng dậy vận động khi phải ngồi lâu. Khi có chảy máu, đau kéo dài vùng hậu môn hay nhọt tái đi tái lại thì nên đi khám sớm. Thêm Hỏa Tinh, Linh Tinh thì dễ nóng trong hơn; có Thiên Giải, Địa Giải hội về thì nhẹ đi.
