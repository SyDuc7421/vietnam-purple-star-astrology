---
key: to_hop.thien_phu_sat_tinh.phuc_duc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.84 (Thiên Phủ ở Phúc Đức an tĩnh hưởng phúc; bị Dương Đà, Linh Hỏa, Không Kiếp thì lao khổ qua ngày); phần còn lại theo thông lệ']
scope: phuc_duc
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
- {expect: true, at: suu, stars: {suu: ['thien_phu:M', kinh_duong]}}
- {expect: true, at: suu, stars: {suu: ['thien_phu:M', linh_tinh], ti: [hoa_tinh]}, note: Hỏa Tinh ở tam hợp}
- {expect: false, at: suu, stars: {suu: ['thien_phu:M', dia_kiep]}, note: thiếu Địa Không}
---
**Tính chất:** Thiên Phủ ở Phúc Đức vốn là an tĩnh hưởng phúc. Sách cho bị Kình Dương, Đà La, Linh Tinh, Hỏa Tinh, Địa Không, Địa Kiếp thì lao khổ qua ngày: phúc còn đó nhưng khó ngồi yên mà hưởng.

**Biểu hiện:** Đời sống tinh thần hay bận: lo việc nhà, việc họ, tự thấy mình phải gánh. Khó thả lỏng, ngủ nghỉ thất thường mỗi khi có chuyện. Niềm vui đến từ việc làm được cho người khác hơn là hưởng thụ. Họ hàng có thể đông nhưng phân tán, ít nương tựa nhau; chuyện thờ cúng, của chung dòng họ dễ thành việc phải lo. Về già thường nhẹ hơn nếu biết buông bớt.

**Cần lưu ý:** Dành thời gian nghỉ thật sự, giữ một thói quen giúp tâm an như đi bộ, đọc sách, làm vườn. Chia việc họ hàng cho nhiều người thay vì ôm hết. Có Thiên Đồng, Thiên Lương, Hóa Khoa, Lộc Tồn, Tả Phù, Hữu Bật hội về thì nhẹ; Địa Kiếp đồng cung thì càng nên giữ sức.
