---
key: to_hop.tu_vi_tu_sat.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.80 (Tử Vi ở Tài Bạch bị Dương Đà, Linh Hỏa: tiền bạc không vượng); phần còn lại theo thông lệ']
scope: tai_bach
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
- {expect: true, at: tuat, stars: {tuat: ['tu_vi:V', 'thien_tuong:V', kinh_duong]}}
- {expect: true, at: tuat, stars: {tuat: ['tu_vi:V', 'thien_tuong:V', hoa_tinh], ngo: [linh_tinh]}, note: Hỏa Linh}
- {expect: false, at: tuat, stars: {tuat: ['tu_vi:V', 'thien_tuong:V'], ty: [kinh_duong]}, note: Kình Dương ở ngoài tam phương}
---
**Tính chất:** Tử Vi ở Tài Bạch vốn chủ của cải đầy đủ. Sách cho bị Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì tiền bạc không vượng: kho vẫn có nhưng cửa ra vào bị quấy.

**Biểu hiện:** Kiếm được tiền nhờ vị thế, uy tín, nhưng giữ không lâu. Kình Dương, Đà La thì tiền kẹt: chậm thu, khách nợ dây dưa, vốn bị chôn trong hàng tồn hay việc dang dở, đôi khi phải tranh chấp mới lấy lại được. Hỏa Tinh, Linh Tinh thì tiền đến nhanh đi nhanh, chi vội theo cảm xúc, có những khoản chi lớn bất ngờ. Hay tiêu vì thể diện, vì giữ hình ảnh người có của.

**Cần lưu ý:** Giữ một khoản dự phòng riêng, tách bạch tiền làm ăn và chi tiêu gia đình. Theo dõi công nợ chặt, ghi chép rõ khi cho mượn. Cẩn trọng khi đứng ra bảo lãnh. Có Lộc Tồn, Hóa Lộc, Thiên Phủ, Tả Phù, Hữu Bật hội về thì bớt hao; thêm Địa Không, Địa Kiếp thì càng nên thận trọng khi đầu tư.
