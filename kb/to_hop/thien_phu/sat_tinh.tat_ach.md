---
key: to_hop.thien_phu_sat_tinh.tat_ach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thiên Phủ ở Tật Ách khỏe, gặp nạn dễ qua; gặp Dương Đà, Hỏa Linh, Không Kiếp thì phong thấp); phần còn lại theo thông lệ']
book_notes:
- 'tr.90: Thiên Phủ cùng Liêm Trinh thêm Không Kiếp, Không Vong sách đoán tàn tật.'
scope: tat_ach
when:
  all:
  - palace_has: thien_phu
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - tam_phuong_has_all: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
    - all:
      - palace_has_any: [dia_khong, dia_kiep]
      - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M', da_la]}}
- {expect: true, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M', hoa_tinh], than: [linh_tinh]}, note: Linh Tinh ở tam hợp}
- {expect: false, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M'], ngo: [dia_khong, dia_kiep]}, note: Không Kiếp đều ở ngoài cung}
---
**Tính chất:** Thiên Phủ ở Tật Ách là sao giải ách: thể trạng khỏe, có trục trặc cũng dễ qua. Sách cho gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì sinh chứng phong thấp. Theo thông lệ, Thiên Phủ thuộc Thổ, chủ tiêu hóa và cơ thịt; sát tinh làm khí huyết kém lưu thông.

**Biểu hiện:** Hay đau mỏi xương khớp, lưng, gối, nhất là khi trời ẩm lạnh hoặc ngồi lâu một chỗ. Tiêu hóa có lúc kém, đầy bụng khi ăn uống thất thường. Kình Dương, Đà La có thể dính tới va quẹt, trầy xước nhỏ; Hỏa Tinh, Linh Tinh là viêm, nóng trong; Địa Không, Địa Kiếp là mệt mỏi khó gọi tên. Nhìn chung thể trạng nền vẫn tốt, hồi phục được khi chịu nghỉ.

**Cần lưu ý:** Giữ ấm, vận động nhẹ đều đặn, tránh ở nơi ẩm thấp lâu; ăn uống điều độ. Có thể để ý và đi khám khi đau nhức kéo dài hoặc sưng khớp. Có Thiên Giải, Địa Giải, Giải Thần, Thiên Lương, Hóa Khoa hội về thì nhẹ; cùng Liêm Trinh gặp thêm Tuần, Triệt thì nên cẩn thận hơn khi làm việc nặng.
