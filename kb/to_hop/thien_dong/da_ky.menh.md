---
key: to_hop.thien_dong_da_ky.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.139 (Thiên Đồng đi với Đà La, Hóa Kỵ: người cao lớn, đẫy đà nhưng mắt kém trong), tr.28 (phú nôm: Thiên Đồng ngại Đà Kỵ, mắt nhỏ ti hí); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_dong
  - palace_has_any: [da_la, hoa_ky]
  - tam_phuong_has_all: [da_la, hoa_ky]
tests:
- {expect: true, at: tuat, stars: {tuat: ['thien_dong:H', 'da_la:D', hoa_ky]}}
- {expect: true, at: tuat, stars: {tuat: ['thien_dong:H', hoa_ky], thin: ['da_la:D']}, note: Đà La xung chiếu}
- {expect: false, at: tuat, stars: {tuat: ['thien_dong:H', 'da_la:D']}, note: thiếu Hóa Kỵ}
---
**Tính chất:** Thiên Đồng chủ vóc người đầy đặn, mặt tròn. Đà La làm chậm, kéo dài; Hóa Kỵ che, làm vướng. Sách tả người có tổ hợp này cao lớn, đẫy đà nhưng đôi mắt kém trong, mắt nhỏ. Ngoài hình dáng, hai sao này cũng làm cái hiền của Thiên Đồng chuyển sang chậm chạp, ôm việc trong lòng. Thiên Đồng hãm thì rõ hơn.

**Biểu hiện:** Dễ lên cân, nhất là khi ít vận động hoặc ăn uống thất thường. Mắt là điểm yếu: nhìn mỏi, khô, giảm thị lực sớm. Tính chậm quyết, gặp chuyện không vừa ý thì ít nói ra mà để bụng, lâu ngày thành nặng nề. Việc thường kéo dài hơn dự tính, hay vướng thủ tục, chậm trễ do người khác.

**Cần lưu ý:** Giữ thói quen vận động đều, ăn uống điều độ để giữ cân. Nghỉ mắt khi làm việc lâu, khám mắt khi thấy mờ hoặc mỏi kéo dài. Tập nói ra điều khó chịu sớm thay vì giữ lâu. Có Hóa Khoa, Lộc Tồn, Thái Âm sáng hội về thì nhẹ đi; gặp thêm Thiên Hình hoặc Hỏa Tinh, Linh Tinh thì càng nên để ý mắt.
