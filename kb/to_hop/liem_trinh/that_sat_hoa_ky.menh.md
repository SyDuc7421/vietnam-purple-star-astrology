---
key: to_hop.liem_trinh_that_sat_hoa_ky.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.29 (Liêm Trinh, Thất Sát gặp Hóa Kỵ thì bần tiện), tr.152 (Liêm Sát gặp Hóa Kỵ thành hạ cách), tr.159 (Liêm Sát đồng cung thêm Hóa Kỵ và hao, sát tinh); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes:
- 'tr.29: Liêm Sát gặp Hóa Kỵ ở hãm địa sách cho là người bần tiện, có thể tàn tật.'
- 'tr.159: Thân Mệnh có Liêm Sát đồng cung thêm Hóa Kỵ và hao, sát tinh sách đoán chết đường.'
scope: menh
when:
  all:
  - palace_has: [liem_trinh, that_sat]
  - tam_phuong_has_any: [hoa_ky]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep, dai_hao, tieu_hao], min: 1, where: tam_phuong}
tests:
- {expect: true, at: suu, stars: {suu: ['liem_trinh:D', that_sat, hoa_ky], mui: [dia_kiep]}}
- {expect: false, at: suu, stars: {suu: ['liem_trinh:D', that_sat, hoa_ky]}, note: thiếu hao, sát tinh}
- {expect: false, at: suu, stars: {suu: ['liem_trinh:D', that_sat, kinh_duong]}, note: thiếu Hóa Kỵ}
---
**Tính chất:** Liêm Trinh, Thất Sát đồng cung (Sửu, Mùi) vốn được sách khen là "tích phú": cứng cỏi, chịu khó, làm giàu bằng sức mình. Sách nói vế xấu cho hãm địa, mà cặp này ở Sửu, Mùi đều đắc nên ở đây áp theo tinh thần: gặp Hóa Kỵ cùng hao tinh, sát tinh thì thành hạ cách: sức mạnh bị chặn, công làm ra dễ mất, đời nhiều trắc trở.

**Biểu hiện:** Làm nhiều mà kết quả không tương xứng, hay bị chặn ở bước cuối: giấy tờ vướng, đối tác bội ước, tiền bị giữ lại. Tính tự ái cao, ôm việc một mình, ít nhờ người nên càng nặng. Hay phải đi xa, đổi chỗ làm, sống không ổn định một giai đoạn dài. Thân thể dễ có vết thương nhỏ do làm việc nặng hay đi lại nhiều.

**Cần lưu ý:** Nên chọn việc ổn định, tích lũy từng phần thay vì dồn hết vào một lần. Cẩn thận đường sá khi đi xa, không vội. Giữ hồ sơ, hợp đồng rõ ràng để khỏi bị chặn tiền. Có Lộc Tồn, Hóa Lộc, Thiên Lương hội về thì phần "tích phú" vẫn giữ được; càng nhiều sát tinh thì càng nên làm chậm mà chắc.
