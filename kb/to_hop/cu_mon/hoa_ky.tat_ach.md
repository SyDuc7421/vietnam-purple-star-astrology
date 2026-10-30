---
key: to_hop.cu_mon_hoa_ky.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Cự Môn ở Tật Ách gặp Hóa Kỵ nên giữ gìn mắt, tai); phần còn lại theo thông lệ']
book_notes:
- 'tr.91: phú nôm có câu Cự Kỵ nên tránh đò sông.'
scope: tat_ach
when:
  all:
  - palace_has: cu_mon
  - tam_phuong_has_any: [hoa_ky]
  - not: {tam_phuong_has_any: [thien_hinh]}
tests:
- {expect: true, at: ngo, stars: {ngo: ['cu_mon:V', 'hoa_ky:H']}}
- {expect: true, at: hoi, stars: {hoi: ['cu_mon:V'], ti: ['hoa_ky:H']}, note: Hóa Kỵ xung chiếu}
- {expect: false, at: ngo, stars: {ngo: ['cu_mon:V', 'hoa_ky:H'], dan: ['thien_hinh:M']}, note: có cả Thiên Hình thì thuộc entry Hình Kỵ}
- {expect: false, at: ngo, stars: {ngo: ['cu_mon:V']}, note: thiếu Hóa Kỵ}
---
**Tính chất:** Cự Môn ở Tật Ách thuộc thủy, chủ những đường thông trong cơ thể; Hóa Kỵ làm cho tắc, vướng. Sách nhắc khi Cự Môn ở đây gặp Hóa Kỵ thì nên giữ gìn mắt và tai. Hóa Kỵ đồng cung thì rõ hơn xung chiếu; Cự Môn hãm thì dễ thành chuyện dai dẳng.

**Biểu hiện:** Mắt hay khô, mỏi, nhìn mờ khi mệt; tai dễ ù, ngứa, viêm, nghe kém một bên lúc cảm cúm. Những triệu chứng này thường đến từng đợt, hay tái lại khi thức khuya, căng thẳng, hoặc ở môi trường ồn, nhiều bụi. Người có tổ hợp này cũng hay lo về sức khỏe hơn mức cần.

**Cần lưu ý:** Nên hạn chế nghe nhạc lớn qua tai nghe, giữ tai khô sạch sau khi bơi, nghỉ mắt định kỳ. Đi khám tai mũi họng hoặc mắt khi triệu chứng kéo dài vài ngày, không tự nhỏ thuốc lâu. Có Thiên Lương, Hóa Khoa, Thiên Giải hội về thì nhẹ; thêm Kình Dương, Đà La thì nên khám định kỳ.
