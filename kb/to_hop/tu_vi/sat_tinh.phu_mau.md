---
key: to_hop.tu_vi_sat_tinh.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (Tử Vi ở Phụ Mẫu bị Dương Đà, Linh Hỏa, Không Kiếp); phần còn lại theo thông lệ']
book_notes:
- 'tr.86: Tử Vi ở Phụ Mẫu bị Dương Đà, Linh Hỏa, Không Kiếp và các ác sát, sách đoán hình khắc cha mẹ.'
scope: phu_mau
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
- {expect: true, at: than, stars: {than: ['tu_vi:M', 'thien_phu:B', da_la]}}
- {expect: true, at: than, stars: {than: ['tu_vi:M', 'thien_phu:B', dia_khong], dan: [dia_kiep]}, note: Không Kiếp xung chiếu}
- {expect: false, at: than, stars: {than: ['tu_vi:M', 'thien_phu:B'], dan: [dia_khong, dia_kiep]}, note: Không Kiếp đều ở ngoài cung}
---
**Tính chất:** Tử Vi ở Phụ Mẫu vốn không khắc, cha mẹ có vị thế, nề nếp. Sách cho bị Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì thành thế hình khắc: duyên với cha mẹ mỏng hơn, dễ bất đồng, xa cách.

**Biểu hiện:** Cha mẹ nghiêm, kỳ vọng nặng, ít khi nói lời mềm. Hai thế hệ khác quan niệm, dễ va chạm khi chọn nghề, chọn bạn đời, chỗ ở. Có thể phải tự lập sớm, sống xa nhà. Kình Dương, Đà La thì mâu thuẫn âm ỉ, kéo dài; Hỏa Tinh, Linh Tinh thì va chạm gay gắt nhưng mau qua; Địa Không, Địa Kiếp thì sự giúp đỡ từ gia đình hụt, khó trông vào tài sản cha mẹ. Với cấp trên cũng hay có cảm giác bị áp đặt.

**Cần lưu ý:** Giữ liên lạc đều, chọn lời mềm khi bất đồng, tôn trọng mà không nhất thiết phải chiều theo. Nhắc cha mẹ khám sức khỏe định kỳ. Có Thiên Phủ, Tả Phù, Hữu Bật, Hóa Khoa hội về thì nhẹ; thêm Hóa Kỵ, Thiên Hình thì xa cách rõ hơn.
