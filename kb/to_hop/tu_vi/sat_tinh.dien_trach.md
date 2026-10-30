---
key: to_hop.tu_vi_sat_tinh.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.88 (Tử Vi ở Điền Trạch bị Hỏa Linh, Dương Đà, Không Kiếp: lúc còn lúc bán); phần còn lại theo thông lệ']
scope: dien_trach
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
    - all:
      - palace_has_any: [dia_khong, dia_kiep]
      - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: hoi, stars: {hoi: ['tu_vi:V', 'that_sat:V', dia_khong], ti: [dia_kiep]}}
- {expect: true, at: hoi, stars: {hoi: ['tu_vi:V', 'that_sat:V', da_la]}, note: Đà La đồng cung}
- {expect: false, at: hoi, stars: {hoi: ['tu_vi:V', 'that_sat:V', dia_khong]}, note: thiếu Địa Kiếp}
---
**Tính chất:** Tử Vi ở Điền Trạch vốn chủ nhà cửa ruộng vườn tốt tươi. Sách cho bị Hỏa Tinh, Linh Tinh, Kình Dương, Đà La hoặc Địa Không, Địa Kiếp thì tài sản lúc còn lúc phải bán: có gây dựng nhưng không giữ trọn.

**Biểu hiện:** Mỗi loại sát tinh cho một kiểu hao. Kình Dương, Đà La: tranh chấp ranh giới, thừa kế, giấy tờ nhà đất vướng lâu mới xong. Hỏa Tinh, Linh Tinh: nhà hay phải sửa chữa đột xuất, hỏng hóc điện nước, dời chỗ ở gấp. Địa Không, Địa Kiếp: mua hớ, đầu tư nhà đất không như kỳ vọng, có lúc phải bán gấp để xoay tiền. Không khí trong nhà dễ căng khi bàn chuyện tài sản chung.

**Cần lưu ý:** Tìm hiểu kỹ pháp lý trước khi mua bán; không dồn hết vốn vào nhà đất, giữ một khoản dự phòng. Kiểm tra điện, bếp, phòng cháy định kỳ. Có Thiên Phủ, Lộc Tồn, Tả Phù, Hữu Bật hội về thì giữ được phần lớn sản nghiệp.
