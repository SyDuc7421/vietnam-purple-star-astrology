---
key: to_hop.liem_trinh_khong_kiep.tat_ach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thiên Phủ cùng Liêm Trinh thêm Không Kiếp, Không Vong; Thiên Tướng gặp Liêm Trinh thêm Không Kiếp thì tay chân bị thương); phần còn lại theo thông lệ']
book_notes:
- 'tr.90: Liêm Trinh cùng Thiên Phủ ở Tật Ách thêm Không Kiếp, Không Vong sách cho là tàn tật.'
- 'tr.90: Thiên Phủ cùng Liêm Trinh thêm Không Kiếp, Không Vong thì tàn tật'
scope: tat_ach
when:
  all:
  - palace_has: liem_trinh
  - palace_has_any: [thien_phu, thien_tuong]
  # Liêm Phủ (Thìn Tuất), Liêm Tướng (Tý Ngọ): Không Kiếp không thể vừa đồng cung vừa đủ cặp trong tam phương, nên chỉ xét đủ cặp trong tam phương
  - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: thin, stars: {thin: ['liem_trinh:B', thien_phu], tuat: [dia_khong], ty: [dia_kiep]}}
- {expect: false, at: thin, stars: {thin: ['liem_trinh:B', thien_phu], tuat: [dia_khong]}, note: thiếu Địa Kiếp}
- {expect: false, at: suu, stars: {suu: ['liem_trinh:D', that_sat, dia_khong], ti: [dia_kiep]}, note: không phải Liêm Phủ hay Liêm Tướng}
---
**Tính chất:** Liêm Trinh cùng Thiên Phủ (Thìn, Tuất) hay Thiên Tướng (Tý, Ngọ) ở Tật Ách vốn chủ ít bệnh, thể trạng vững. Sách nói riêng: Thiên Tướng gặp Liêm Trinh thêm Không Kiếp thì tay chân dễ bị thương; Thiên Phủ cùng Liêm Trinh thì sách chỉ nói nặng khi có thêm Không Kiếp và Tuần, Triệt. Hai sao Không Kiếp mang tính bất ngờ: tổn thương thường đến đột ngột chứ không âm ỉ.

**Biểu hiện:** Dễ trẹo, bong gân, gãy xương tay chân, đứt tay khi làm bếp, làm vườn hay sửa chữa. Hay bị thương lúc vội vàng hoặc lơ đãng, ở những chỗ tưởng an toàn. Thể trạng chung vẫn khá, nên dễ chủ quan, cố làm khi đang đau. Có lúc chấn thương nhỏ để lâu thành tật dai dẳng ở khớp.

**Cần lưu ý:** Khởi động kỹ trước khi vận động, dùng giày, găng tay phù hợp, cẩn thận khi leo thang, dùng máy cắt. Bị thương thì nên đi khám, chụp chiếu cho rõ, nghỉ đủ để hồi phục hẳn. Có Thiên Lương, Thiên Giải, Giải Thần hội về thì nhẹ đi; thêm Kình Dương, Đà La hay Tuần, Triệt thì nên đặc biệt giữ an toàn.
