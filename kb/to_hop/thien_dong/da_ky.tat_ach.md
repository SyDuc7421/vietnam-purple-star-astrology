---
key: to_hop.thien_dong_da_ky.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.139 (Thiên Đồng đi với Đà La, Hóa Kỵ: người đẫy đà nhưng mắt kém trong), tr.28 (phú nôm: Thiên Đồng ngại Đà Kỵ); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has: thien_dong
  - palace_has_any: [da_la, hoa_ky]
  - tam_phuong_has_all: [da_la, hoa_ky]
tests:
- {expect: true, at: mao, stars: {mao: ['thien_dong:D', hoa_ky], dau: [da_la]}}
- {expect: false, at: mao, stars: {mao: ['thien_dong:D', hoa_ky]}, note: thiếu Đà La}
---
**Tính chất:** Thiên Đồng thuộc thủy, ở Tật Ách vốn ít tật bệnh, nhưng chủ về sự tích nước, tích mỡ khi sống quá nhàn. Đà La (chậm, ứ) và Hóa Kỵ (che, tắc) đi cùng thì sách nói rõ hai điểm: thân hình đẫy đà và mắt kém trong.

**Biểu hiện:** Mắt là chỗ cần giữ nhất: dễ mỏi, khô, nhìn mờ, có thể phải đeo kính sớm hoặc mắt hay đỏ, cộm. Cơ thể dễ giữ nước, lên cân, tiêu hóa chậm, người nặng nề khi ít vận động. Những khó chịu này thường âm ỉ, kéo dài chứ ít khi đến đột ngột, nên dễ bị bỏ qua.

**Cần lưu ý:** Nên để ý mắt từ sớm: đủ ánh sáng khi đọc, nghỉ mắt định kỳ khi dùng màn hình, khám mắt khi thấy mờ hay đau kéo dài. Giữ cân nặng bằng vận động đều và ăn uống điều độ, hạn chế đồ ngọt, nhiều muối. Thiên Đồng miếu vượng thì nhẹ, phát hiện sớm là dễ điều chỉnh; gặp thêm Thiên Hình, Hỏa Tinh thì càng nên khám định kỳ.
