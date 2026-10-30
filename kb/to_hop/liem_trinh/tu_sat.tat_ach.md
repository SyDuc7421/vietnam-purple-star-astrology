---
key: to_hop.liem_trinh_tu_sat.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thất Sát cùng Liêm Trinh có mục tật, gặp Kình Đà, Linh Hỏa càng xấu; Phá Quân cùng Liêm Trinh thương tích), tr.150 (Liêm Trinh, Dương Đà, Hỏa Linh ở Tật Ách chủ bệnh tật); phần còn lại theo thông lệ']
book_notes:
- 'tr.90: Phá Quân cùng Liêm Trinh ở Tật Ách sách cho là thương tích tàn tật.'
- 'tr.150: Liêm Trinh, Dương Đà, Hỏa Linh ở Tật Ách sách cho là chủ bệnh tật, yểu chiết.'
scope: tat_ach
when:
  all:
  - palace_has: liem_trinh
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: mui, stars: {mui: ['liem_trinh:D', that_sat, kinh_duong], hoi: [hoa_tinh]}}
- {expect: false, at: mui, stars: {mui: ['liem_trinh:D', that_sat, kinh_duong]}, note: chỉ một sát tinh}
---
**Tính chất:** Liêm Trinh ở Tật Ách chủ khí huyết và những chỗ dễ nóng, dễ viêm. Gặp từ hai sao trong Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì sách nói rõ là bệnh tật nặng hơn. Nặng về đâu tùy sao đồng cung: cùng Thất Sát (Sửu, Mùi) thì về mắt; cùng Phá Quân (Mão, Dậu) thì thương tích; cùng Tham Lang (Tỵ, Hợi) hãm thì cũng hay về mắt.

**Biểu hiện:** Kình Dương, Đà La thiên về va đập, trầy xước, gãy, phải khâu; Hỏa Tinh, Linh Tinh thiên về nóng trong, viêm, bỏng, sốt cao. Mắt dễ đỏ, khô, mỏi, cận sớm hoặc có lúc bị tổn thương do bụi, vật bắn vào. Hay bị thương nhẹ khi chơi thể thao, làm việc tay chân, đi xe. Vết thương thường lâu lành hơn người khác.

**Cần lưu ý:** Đeo kính bảo hộ khi làm việc có bụi, mạt kim loại, hóa chất; khám mắt định kỳ, đi khám ngay khi mắt đau, mờ đột ngột. Cẩn thận khi lái xe, leo cao, dùng dụng cụ sắc. Giữ ăn uống mát, tránh rượu. Có Thiên Lương, Thiên Đồng, Thiên Giải hội về thì nhẹ đi; thêm Địa Không, Địa Kiếp hay Hóa Kỵ thì nên giữ gìn hơn.
