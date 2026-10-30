---
key: to_hop.tu_vi_tu_sat.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.78 (Tử Vi ở Quan Lộc bị Dương Đà, Linh Hỏa: tầm thường); phần còn lại theo thông lệ']
scope: quan_loc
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
- {expect: true, at: ngo, stars: {ngo: ['tu_vi:M', da_la]}}
- {expect: true, at: ngo, stars: {ngo: ['tu_vi:M', linh_tinh], dan: [hoa_tinh]}, note: Hỏa Linh}
- {expect: false, at: ngo, stars: {ngo: ['tu_vi:M', linh_tinh]}, note: thiếu Hỏa Tinh}
- {expect: false, at: ngo, stars: {ngo: ['tu_vi:M'], mao: [da_la]}, note: Đà La ở ngoài tam phương}
---
**Tính chất:** Sách cho Tử Vi ở Quan Lộc bị Kình Dương, Đà La hoặc Hỏa Tinh, Linh Tinh thì sự nghiệp chỉ ở mức tầm thường. Sát tinh làm vị trí của Tử Vi chông chênh: có tài điều hành mà khó lên cao, hoặc lên rồi khó giữ lâu.

**Biểu hiện:** Công việc nhiều va chạm với cấp trên, đồng nghiệp; dễ bị cản, chậm thăng tiến, hay đổi chỗ làm. Kình Dương, Đà La thì trì trệ, hồ sơ vướng, cạnh tranh ngầm, bị nói sau lưng; Hỏa Tinh, Linh Tinh thì nóng nảy, quyết định vội, xung đột bùng lên rồi tắt. Thường hợp nghề kỹ thuật, thực hành, hoặc tự làm chủ quy mô vừa hơn là tranh vị trí trong bộ máy lớn.

**Cần lưu ý:** Kiềm chế nóng nảy khi bất đồng, để việc nguội rồi hãy bàn. Tích lũy chuyên môn vững để giá trị không phụ thuộc chức danh. Tìm hiểu kỹ điều khoản trước khi ký hợp đồng lao động hay hợp tác. Tả Phù, Hữu Bật, Hóa Quyền, Hóa Khoa hội về thì phần trở ngại giảm rõ.
