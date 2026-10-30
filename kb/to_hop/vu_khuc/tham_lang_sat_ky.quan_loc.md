---
key: to_hop.vu_khuc_tham_lang_sat_ky.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.27 (Vũ Khúc, Tham Lang thêm sát tinh, Hóa Kỵ là người giỏi kỹ nghệ); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: vu_khuc
  - any:
    - palace_has: tham_lang
    - doi_cung_has_any: [tham_lang]
  - tam_phuong_has_any: [hoa_ky]
  - tam_phuong_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {expect: true, at: mui, stars: {mui: ['vu_khuc:M', 'tham_lang:M', hoa_ky], mao: [dia_kiep]}}
- {expect: false, at: mui, stars: {mui: ['vu_khuc:M', 'tham_lang:M'], mao: [dia_kiep]}, note: thiếu Hóa Kỵ}
---
**Tính chất:** Vũ Khúc với Tham Lang vốn là bộ sao làm ăn, kinh doanh. Khi thêm sát tinh và Hóa Kỵ, đường làm quan, làm lớn bị cản, nhưng sách lại cho là người giỏi kỹ nghệ: cái sắc của sát tinh và sự chăm chú của Hóa Kỵ dồn vào tay nghề.

**Biểu hiện:** Sự nghiệp đi theo hướng chuyên môn kỹ thuật: thợ giỏi, kỹ sư, người làm nghề thủ công, cơ khí, kim hoàn, sửa chữa, lập trình, hoặc nghề cần độ tỉ mỉ cao. Thích tự tay làm hơn là quản người; giỏi xử lý việc khó mà người khác bỏ dở. Thăng tiến nhờ tay nghề và uy tín nghề hơn là chức vụ.

**Cần lưu ý:** Hóa Kỵ dễ sinh hiểu lầm với cấp trên, đồng nghiệp: nên nói rõ cách làm của mình, ghi chép công việc. Giữ an toàn lao động khi làm việc với máy móc, dụng cụ. Có Hóa Lộc, Hóa Quyền hội về thì tay nghề thành nguồn thu ổn định.
