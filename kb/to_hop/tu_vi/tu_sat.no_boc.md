---
key: to_hop.tu_vi_tu_sat.no_boc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.87 (Tử Vi ở Nô Bộc gặp Kình Dương, Đà La, Linh Hỏa: gặp người láo khoét); phần còn lại theo thông lệ']
book_notes:
- 'tr.87: Tử Vi ở Nô Bộc gặp Kình Dương, Đà La, Linh Hỏa sách nói chỉ gặp toàn bọn láo khoét.'
scope: no_boc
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
- {expect: true, at: dau, stars: {dau: ['tu_vi:B', 'tham_lang:H', kinh_duong]}}
- {expect: true, at: dau, stars: {dau: ['tu_vi:B', 'tham_lang:H', linh_tinh], suu: [hoa_tinh]}, note: Hỏa Linh}
- {expect: false, at: dau, stars: {dau: ['tu_vi:B', 'tham_lang:H'], ngo: [kinh_duong]}, note: Kình Dương ở ngoài tam phương}
---
**Tính chất:** Tử Vi ở Nô Bộc vốn được người dưới đắc lực, giúp làm ra của. Sách cho gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì chỉ gặp toàn người nói nhiều, không thật: vòng quanh mình đông nhưng ít người đáng tin.

**Biểu hiện:** Bạn bè, đối tác đông nhưng nhiều người ba hoa, hứa suông, kể công giỏi mà làm ẩu. Cộng sự, nhân viên dễ mượn danh mình để làm việc riêng. Kình Dương, Đà La thì tranh giành, nói sau lưng, gây bè phái trong nhóm; Hỏa Tinh, Linh Tinh thì xích mích bùng lên bất ngờ, người đến người đi nhanh. Mình hay mềm lòng với lời khen, giao việc dựa trên cảm tình.

**Cần lưu ý:** Chọn người bằng việc làm thực tế, giao việc có mốc kiểm tra. Không giao quyền, tiền, mật khẩu cho người mới quen. Ghi lại thỏa thuận quan trọng bằng văn bản. Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt hội về thì vẫn có người tốt xen vào để dựa.
