---
key: to_hop.thien_dong_thai_am_sat.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.28 (Thiên Đồng, Thái Âm ở cung hãm thêm sát tinh thì thiên về nghề kỹ nghệ), tr.79 (Thiên Đồng cùng Thái Âm hãm ở Quan Lộc rất xấu); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: [thien_dong, thai_am]
  - brightness_in: {star: thai_am, levels: [H]}
  - tam_phuong_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_dong:H', 'thai_am:H'], ty: [dia_kiep]}}
- {expect: false, at: ngo, stars: {ngo: ['thien_dong:H', 'thai_am:H']}, note: không có sát tinh}
---
**Tính chất:** Sách cho Thiên Đồng cùng Thái Âm hãm ở Quan Lộc là đường công danh rất khó; thêm sát tinh thì người này hợp sống bằng kỹ nghệ, tay nghề. Hai điều đi với nhau: con đường thăng tiến theo chức vụ, danh vị dễ trắc trở, còn con đường chuyên môn, kỹ thuật lại là chỗ đứng vững.

**Biểu hiện:** Ở môi trường cần quan hệ, chính trị nội bộ thì dễ bị lép, công sức ít được ghi nhận, hay đổi chỗ làm. Ở vị trí kỹ thuật, sản xuất, chế tác, sửa chữa, làm nghề tự do theo đơn hàng thì lại được việc, được tin. Thu nhập theo sản phẩm, theo giờ làm nhiều hơn là theo chức danh. Có lúc chán nản vì thấy người khác lên nhanh hơn mình.

**Cần lưu ý:** Nên chọn nghề có kỹ năng cụ thể và mài giũa lâu dài; ký hợp đồng, nhận việc thì đọc kỹ điều khoản. Tránh tranh giành vị trí bằng đường vòng. Có Hóa Khoa, Hóa Quyền, Thiên Khôi, Thiên Việt hội về thì có cơ hội làm tới vị trí chuyên gia; gặp Kình Dương, Hỏa Tinh nên cẩn thận an toàn khi làm việc với máy móc, dụng cụ.
