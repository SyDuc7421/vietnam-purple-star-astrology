---
key: to_hop.tham_lang_hinh_ky.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.32 (Tham Lang bị Hình Kỵ xung phá: nhiều vết thương, vết sẹo); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has: tham_lang
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: ty, stars: {ty: ['tham_lang:V', hoa_ky], thin: [thien_hinh]}}
- {expect: false, at: ty, stars: {ty: ['tham_lang:V'], thin: [thien_hinh]}, note: thiếu Hóa Kỵ}
---
**Tính chất:** Thiên Hình chủ dao kéo, va chạm; Hóa Kỵ chủ vướng mắc, kéo dài. Tham Lang ở Tật Ách gặp đủ cả hai thì sách cho là trên người nhiều vết thương, vết sẹo. Tham Lang hãm thì rõ hơn; miếu vượng thì thường chỉ là vết xước, sẹo nhỏ.

**Biểu hiện:** Dễ trầy xước, đứt tay, bỏng nhẹ khi làm việc tay chân, nấu nướng, chơi thể thao; có thể từng phải khâu vết thương hoặc làm tiểu phẫu. Vết thương lâu lành, dễ để lại sẹo, sẹo thâm. Vì Tham Lang thiên về vui chơi, nhiều va quẹt đến từ lúc ham vui mà thiếu cẩn thận.

**Cần lưu ý:** Nên dùng đồ bảo hộ khi chơi thể thao, làm việc với dao, máy; xử lý vết thương sạch sẽ, đúng cách để hạn chế sẹo. Vết thương sưng, đau kéo dài thì nên đi khám. Gặp thêm Kình Dương, Đà La thì cần cẩn thận hơn khi lái xe, leo trèo; có Thiên Giải, Địa Giải hoặc Hóa Khoa thì nhẹ đi.
