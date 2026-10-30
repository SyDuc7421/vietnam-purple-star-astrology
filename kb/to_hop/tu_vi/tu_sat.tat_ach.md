---
key: to_hop.tu_vi_tu_sat.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Tử Vi ở Tật Ách gặp Dương Đà, Linh Hỏa: thường có âm tật); phần còn lại theo thông lệ']
book_notes:
- 'tr.90: Tử Vi ở Tật Ách gặp Dương Đà, Linh Hỏa sách cho thường có âm tật.'
scope: tat_ach
when:
  all:
  - palace_has: tu_vi
  - any:
    - any:
      - palace_has_any: [kinh_duong, da_la]
      - tam_phuong_has_all: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: suu, stars: {suu: ['tu_vi:V', 'pha_quan:V', kinh_duong]}}
- {expect: true, at: suu, stars: {suu: ['tu_vi:V', 'pha_quan:V', hoa_tinh], ti: [linh_tinh]}, note: Hỏa Linh}
- {expect: false, at: suu, stars: {suu: ['tu_vi:V', 'pha_quan:V', hoa_tinh]}, note: thiếu Linh Tinh}
---
**Tính chất:** Tử Vi ở Tật Ách vốn ít tai họa lớn, có sức giải. Sách cho gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì thường có âm tật: những vấn đề sức khỏe kín, âm ỉ, khó thấy từ ngoài, dễ bị bỏ qua lâu.

**Biểu hiện:** Theo thông lệ, Tử Vi thuộc hành thổ nên hay liên quan tiêu hóa, dạ dày, ăn uống thất thường. Kình Dương, Đà La thì hay đau nhức âm ỉ, xương khớp, lưng, hoặc trầy xước, va quẹt nhỏ; Hỏa Tinh, Linh Tinh thì nóng trong, mụn nhọt, căng thẳng thần kinh, mất ngủ. Người có Tử Vi hay giữ thể diện, ít than mệt, nên dấu hiệu thường kéo dài rồi mới đi khám.

**Cần lưu ý:** Nên khám sức khỏe định kỳ thay vì đợi đau mới đi; khi có dấu hiệu kéo dài (đau âm ỉ, mệt không rõ lý do) nên đi khám sớm. Ăn uống đúng giờ, vận động vừa sức, cẩn thận khi làm việc nặng. Có Thiên Phủ, Lộc Tồn, Hóa Khoa, Thiên Giải hội về thì nhẹ đi.
