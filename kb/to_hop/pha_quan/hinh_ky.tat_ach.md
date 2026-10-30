---
key: to_hop.pha_quan_hinh_ky.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.40 (Phá Quân cùng Hình Kỵ đồng độ), tr.90 (Phá Quân ở Tật Ách); phần còn lại theo thông lệ']
book_notes:
- 'tr.40: Phá Quân cùng Hình Kỵ đồng độ, sách đoán suốt đời tai nạn.'
scope: tat_ach
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: than, stars: {than: ['pha_quan:H', thien_hinh], ty: [hoa_ky]}}
- {expect: false, at: than, stars: {than: ['pha_quan:H', thien_hinh]}, note: thiếu Hóa Kỵ}
---
**Tính chất:** Phá Quân ở Tật Ách chủ hao tổn, lúc nhỏ hay ghẻ lở ngoài da. Thiên Hình là dao kéo, thương tích; Hóa Kỵ là tắc, ứ, dai dẳng. Ba sao gặp nhau, sách xếp vào thế hay gặp chuyện về thân thể: va chạm, trầy xước, có lúc phải can thiệp. Phá Quân hãm thì dễ gặp hơn.

**Biểu hiện:** Dễ có sẹo, vết thương ở tay chân do bất cẩn; vết thương nhỏ mà lâu lành, hay tái đi tái lại. Có giai đoạn phải làm thủ thuật nhỏ, khâu, nhổ răng, xử lý vết thương. Da dễ kích ứng, mẩn ngứa khi thời tiết đổi. Hay chủ quan với cơ thể, đau mà vẫn cố làm nên chuyện nhỏ thành dai.

**Cần lưu ý:** Nên để ý an toàn khi lao động, chơi thể thao mạnh, dùng dao kéo, máy móc; mang đồ bảo hộ khi cần. Vết thương lâu lành, da có dấu hiệu lạ kéo dài thì đi khám sớm. Có Thiên Giải, Địa Giải, Giải Thần hay Thiên Đức, Nguyệt Đức hội về thì nhẹ hơn; thêm Kình Dương, Đà La thì càng nên cẩn thận.
