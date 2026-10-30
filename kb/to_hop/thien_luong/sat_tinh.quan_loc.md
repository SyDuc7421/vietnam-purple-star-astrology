---
key: to_hop.thien_luong_sat_tinh.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Thiên Lương ở Quan Lộc bị Kình Đà, Hỏa Linh, Không Kiếp thì bình thường); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: thien_luong
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: ty, stars: {ty: ['thien_luong:V', kinh_duong], ngo: [dia_khong]}}
- {expect: false, at: ty, stars: {ty: ['thien_luong:V', kinh_duong]}, note: chỉ một sát tinh}
- {expect: false, at: ty, stars: {ty: ['thien_luong:V'], ngo: [dia_khong], thin: [hoa_tinh]}, note: sát tinh không ở trong cung}
---
**Tính chất:** Thiên Lương ở Quan Lộc chủ sự nghiệp dựa vào uy tín, chuyên môn, vai trò giám sát, cố vấn. Có sát tinh đóng ngay cung và thêm sát tinh khác hội về (Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp), sách cho là công danh chỉ ở mức bình thường: cái tốt của Thiên Lương bị cản, khó vươn lên vị trí cao như cách miếu vượng thường hứa.

**Biểu hiện:** Làm việc tận tâm nhưng hay vướng cản trở: dự án bị dừng giữa chừng, cấp trên thay đổi, cơ hội thăng tiến đến rồi lỡ. Dễ va chạm vì tính hay nói thẳng chuyện đúng sai trong môi trường có người ganh ghét. Kình Dương, Hỏa Tinh thì va chạm công khai; Đà La, Linh Tinh thì trì trệ, âm thầm; Địa Không, Địa Kiếp thì công sức dễ đổ vào việc không thành.

**Cần lưu ý:** Nên chọn môi trường ổn định, có quy trình rõ thay vì nơi nhiều tranh chấp. Lưu giữ hồ sơ, văn bản về phần việc của mình. Góp ý qua kênh chính thức, mềm lời. Tìm hiểu kỹ trước khi ký hợp đồng hay nhận trách nhiệm pháp lý. Có Hóa Khoa, Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt hội về thì vượt được nhiều trở ngại.
