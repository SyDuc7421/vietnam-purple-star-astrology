---
key: to_hop.cu_mon_hinh_ky.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.34 (Cự Môn ở Tật Ách gặp Thiên Hình, Hóa Kỵ thì đau mắt); phần còn lại theo thông lệ']
book_notes:
- 'tr.34: thêm sát tinh xung phá nặng thì sách đoán tàn tật.'
scope: tat_ach
when:
  all:
  - palace_has: cu_mon
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: tuat, stars: {tuat: ['cu_mon:H', 'hoa_ky:D'], dan: ['thien_hinh:M']}}
- {expect: true, at: mao, stars: {mao: ['cu_mon:M', 'thien_co:M', 'thien_hinh:M', 'hoa_ky:V']}}
- {expect: false, at: tuat, stars: {tuat: ['cu_mon:H', 'hoa_ky:D']}, note: thiếu Thiên Hình}
---
**Tính chất:** Cự Môn ở Tật Ách vốn chủ những chỗ bị che, bị tắc trong cơ thể. Gặp Hóa Kỵ (vướng, tối) và Thiên Hình (dao kéo, tổn thương), sách nói rõ: dễ đau mắt. Cự Môn hãm thì biểu hiện sớm, dai dẳng hơn; miếu vượng thì thường nhẹ, xử lý được nếu phát hiện sớm.

**Biểu hiện:** Mắt là chỗ yếu nhất: hay đỏ, cộm, viêm, chảy nước, mỏi khi đọc lâu; có người phải đeo kính sớm hoặc từng làm thủ thuật ở mắt. Dễ có những va quệt nhỏ vùng mặt, mắt khi làm việc tay chân. Lúc căng thẳng, thiếu ngủ thì triệu chứng ở mắt rõ lên trước tiên.

**Cần lưu ý:** Nên giữ vệ sinh mắt, nghỉ mắt theo nhịp khi làm việc với màn hình, đeo kính bảo hộ khi làm việc có bụi, mảnh vụn, hóa chất. Đi khám mắt khi thấy đỏ, đau, mờ kéo dài thay vì tự xử lý. Có Thiên Lương, Thiên Giải, Giải Thần, Hóa Khoa hội về thì nhẹ đi; gặp thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì càng nên khám định kỳ.
