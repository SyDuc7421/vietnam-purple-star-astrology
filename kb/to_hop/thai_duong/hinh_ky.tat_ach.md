---
key: to_hop.thai_duong_hinh_ky.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.25 (Thái Dương bị Hình Kỵ dễ hư mắt); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has: thai_duong
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: hoi, stars: {hoi: ['thai_duong:H', hoa_ky], ti: [thien_hinh]}}
- {expect: false, at: hoi, stars: {hoi: ['thai_duong:H'], ti: [thien_hinh]}, note: thiếu Hóa Kỵ}
---
**Tính chất:** Thái Dương ở Tật Ách chủ về mắt, đầu, huyết áp và phần dương khí của cơ thể. Gặp Thiên Hình (dao kéo, tổn thương) và Hóa Kỵ (tắc, che) thì sách nói rõ: dễ hại mắt.

**Biểu hiện:** Mắt là chỗ cần giữ nhất: dễ cận, loạn, khô mắt, viêm, hoặc phải can thiệp (đeo kính sớm, thủ thuật mắt). Hay nhức đầu khi làm việc quá sức, dễ nóng trong. Thái Dương hãm thì biểu hiện sớm và dai dẳng hơn; miếu vượng thì thường nhẹ, phát hiện sớm là xử lý được.

**Cần lưu ý:** Nên để ý mắt từ sớm: nghỉ mắt khi làm việc lâu, đủ ánh sáng, đeo kính râm khi nắng gắt, khám mắt định kỳ và đi khám khi thấy mờ, đau, đỏ kéo dài. Giữ nhịp sinh hoạt, tránh thức khuya liên tục.
