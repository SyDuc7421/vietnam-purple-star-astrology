---
key: to_hop.thien_tuong_sat_tinh.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Thiên Tướng ở Quan Lộc bị Kình Đà, Hỏa Linh, Không Kiếp dễ mất chức, bị dồn ép); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: thien_tuong
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: hoi, stars: {hoi: ['thien_tuong:D', dia_kiep], mao: [da_la]}}
- {expect: false, at: hoi, stars: {hoi: ['thien_tuong:D'], mao: [da_la], mui: [dia_kiep]}, note: sát tinh đều ở ngoài cung}
- {expect: false, at: hoi, stars: {hoi: ['thien_tuong:D', dia_kiep]}, note: chỉ một sát tinh}
---
**Tính chất:** Thiên Tướng ở Quan Lộc là ấn trong tay, chủ chức vị. Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp vào cung và hội thêm ở tam phương thì sách cho là dễ mất chức, bị dồn ép: ấn còn đó nhưng hay bị tước, bị chuyển, bị gây khó. Thiên Tướng miếu vượng thì thường mất rồi lấy lại được; hãm thì thăng trầm nhiều lần.

**Biểu hiện:** Sự nghiệp đi theo nhịp lên nhanh rồi bị khựng: đổi cấp trên là đổi vị trí, tái cơ cấu là bị luân chuyển, dự án đang chạy thì bị cắt. Kình Đà nhiều thì hay vướng cạnh tranh nội bộ, bị bắt lỗi quy trình; Hỏa Linh nhiều thì biến động đột ngột; Không Kiếp nhiều thì công sức dễ thành công cốc, bị người khác nhận công. Hay được giao việc khó, việc "chữa cháy", làm tốt nhưng ít được giữ lâu.

**Cần lưu ý:** Nên có một nghề chuyên môn vững để không phụ thuộc hoàn toàn vào chức danh. Giữ đúng quy định, lưu lại bằng chứng công việc, tránh nhận việc vượt thẩm quyền hay ký thay người khác. Có Tả Phù, Hữu Bật, Hóa Khoa, Lộc Tồn hội về thì đỡ nhiều, sau mỗi lần khựng vẫn có chỗ đứng mới.
