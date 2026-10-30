---
key: to_hop.thien_dong_thien_luong_tu_sat.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thiên Đồng cùng Thiên Lương ở Tật Ách thêm Tứ Sát thì bệnh về tâm khí); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has: [thien_dong, thien_luong]
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: dan, stars: {dan: ['thien_dong:V', 'thien_luong:M', da_la]}}
- {expect: true, at: dan, stars: {dan: ['thien_dong:V', 'thien_luong:M', hoa_tinh], tuat: [linh_tinh]}, note: Hỏa Linh}
- {expect: false, at: dan, stars: {dan: ['thien_dong:V', 'thien_luong:M'], than: [da_la]}, note: Đà La chỉ ở đối cung}
---
**Tính chất:** Thiên Đồng cùng Thiên Lương ở Tật Ách (Dần, Thân) vốn là thế được che chở, ít bệnh, có bệnh cũng dễ qua. Sách nói thêm Tứ Sát (Kình Dương, Đà La, Hỏa Tinh, Linh Tinh) thì bệnh nằm ở tâm khí: phần tim, ngực và tinh thần, những thứ chịu ảnh hưởng của lo nghĩ dồn nén.

**Biểu hiện:** Dễ hồi hộp, tim đập nhanh khi căng thẳng, tức ngực, khó thở nhẹ khi mệt, ngủ không sâu. Người này hay ôm lo cho người khác (tính của Thiên Lương), lại ít than (tính của Thiên Đồng), nên áp lực tích lâu mới lộ ra qua cơ thể. Có giai đoạn tâm trạng xuống, uể oải, mất hứng thú.

**Cần lưu ý:** Nên để ý nhịp tim, huyết áp và đi khám khi có cảm giác tức ngực, hồi hộp kéo dài. Giữ thói quen vận động nhẹ đều đặn, ngủ đủ, có khoảng nghỉ cho đầu óc. Chia sẻ bớt việc và chuyện lo với người thân thay vì tự gánh. Có Hóa Khoa, Thiên Khôi, Thiên Việt hội về thì việc chữa trị thường thuận, gặp được thầy thuốc tốt.
