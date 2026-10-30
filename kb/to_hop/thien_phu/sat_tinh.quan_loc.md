---
key: to_hop.thien_phu_sat_tinh.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Thiên Phủ ở Quan Lộc văn võ đều hay nếu không bị Dương Đà, Linh Hỏa, Kiếp Không; cùng Liêm Trinh, Vũ Khúc gặp Không Kiếp thì bình thường); phần còn lại theo thông lệ']
scope: quan_loc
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
- {expect: true, at: mui, stars: {mui: ['thien_phu:M', kinh_duong]}}
- {expect: true, at: mui, stars: {mui: ['thien_phu:M', dia_khong], mao: [dia_kiep]}, note: Địa Kiếp ở tam hợp}
- {expect: true, at: mui, stars: {mui: ['thien_phu:M'], hoi: [da_la], suu: [kinh_duong]}, note: Kình Đà cùng chiếu về}
- {expect: false, at: mui, stars: {mui: ['thien_phu:M', linh_tinh]}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Sách cho Thiên Phủ ở Quan Lộc, nhất là khi miếu, thì đi đường văn hay đường võ đều có chỗ đứng, với điều kiện không bị Kình Dương, Đà La, Linh Tinh, Hỏa Tinh, Địa Không, Địa Kiếp; cùng Liêm Trinh, Vũ Khúc mà gặp Không Kiếp thì chỉ ở mức bình thường. Thiên Phủ có sức chế sát tinh nên sự nghiệp không hỏng hẳn, nhưng bị giảm sức, đi chậm.

**Biểu hiện:** Năng lực có, được giao việc, nhưng hay gặp cạnh tranh, người ngáng, đổi cấp trên, dự án dừng giữa chừng. Kình Dương, Đà La làm việc nhiều va chạm, kéo dài; Hỏa Tinh, Linh Tinh làm có lúc áp lực dồn đến đột ngột; Địa Không, Địa Kiếp làm kế hoạch dễ đổ, thăng tiến lỡ nhịp. Thường phải qua vài nơi mới tìm được vị trí ổn.

**Cần lưu ý:** Ghi rõ trách nhiệm, phạm vi việc bằng văn bản; tránh tranh luận gay gắt nơi làm việc. Ưu tiên môi trường ổn định thay vì đổi chỗ theo cảm hứng. Có Tả Phù, Hữu Bật, Hóa Khoa, Hóa Quyền, Thiên Khôi, Thiên Việt hội về thì gỡ được nhiều.
