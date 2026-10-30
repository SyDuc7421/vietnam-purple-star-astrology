---
key: to_hop.thai_duong_hinh_ky.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.25 (Thái Dương bị Hình Kỵ); phần còn lại theo thông lệ']
book_notes:
- 'tr.25: Thái Dương gặp Hình Kỵ sách đoán hư mắt hoặc khắc phụ mẫu.'
scope: menh
when:
  all:
  - palace_has: thai_duong
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: tuat, stars: {tuat: ['thai_duong:H', hoa_ky, thien_hinh]}}
- {expect: false, at: tuat, stars: {tuat: ['thai_duong:H', thien_hinh]}, note: thiếu Hóa Kỵ}
---
**Tính chất:** Thái Dương thủ Mệnh vốn chủ người sáng sủa, thẳng, thích làm việc vì người khác. Gặp Thiên Hình và Hóa Kỵ thì cái sáng bị che và bị cắt: sách cho là dễ hại mắt, hoặc duyên với cha mẹ (nhất là cha) mỏng. Thái Dương hãm thì rõ hơn.

**Biểu hiện:** Tính cương, nói thẳng tới mức gắt, dễ bị hiểu lầm là khó chịu; lòng tốt bỏ ra nhiều mà ít được ghi nhận, hay mang tiếng oan. Có xu hướng tự gánh việc, ít nhờ ai, căng thẳng dồn lâu. Quan hệ với cha hoặc người bề trên dễ có khoảng cách. Mắt là điểm yếu của cơ thể: hay mỏi, khô, giảm thị lực sớm, nhất là khi làm việc nhiều với màn hình.

**Cần lưu ý:** Mềm lời khi góp ý, giải thích rõ ý tốt của mình để tránh oan. Giữ thói quen nghỉ mắt, khám mắt khi thấy mờ, mỏi kéo dài. Có Hóa Khoa, Lộc Tồn, Tả Phù, Hữu Bật hội về thì danh tiếng vẫn sáng, phần va chạm nhẹ đi.
