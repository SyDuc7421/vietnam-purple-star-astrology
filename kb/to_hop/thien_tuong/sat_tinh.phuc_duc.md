---
key: to_hop.thien_tuong_sat_tinh.phuc_duc
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.84 (Thiên Tướng ở Phúc Đức an nhàn hưởng phúc, thêm Kình Đà, Hỏa Linh, Không Kiếp thì không được nhàn tĩnh); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: phuc_duc
when:
  all:
  - palace_has: thien_tuong
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: thin, stars: {thin: ['thien_tuong:V', tu_vi, linh_tinh], tuat: [dia_kiep]}}
- {expect: false, at: thin, stars: {thin: ['thien_tuong:V', tu_vi, linh_tinh], mao: [dia_kiep]}, note: Địa Kiếp ngoài tam phương}
---
**Tính chất:** Thiên Tướng ở Phúc Đức chủ đời sống tinh thần an ổn, biết hưởng, được phúc của gia đình che chở. Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp vào cung và hội thêm ở tam phương thì sách cho là không được nhàn: phúc vẫn có nhưng tâm khó yên, hưởng không trọn.

**Biểu hiện:** Có điều kiện nghỉ ngơi mà đầu óc vẫn bận, hay lo việc người khác, nhận thêm trách nhiệm họ hàng. Kình Đà nhiều thì hay nghĩ ngợi, ấm ức chuyện cũ; Hỏa Linh nhiều thì dễ bồn chồn, khó ngủ khi có việc; Không Kiếp nhiều thì thấy trống trải, hay tìm đến triết lý, tôn giáo, chuyện tâm linh để cân bằng. Trong dòng họ có thể có người phải gánh vác nhiều, hoặc nhà cửa, mồ mả, việc chung của họ còn dang dở cần mình lo.

**Cần lưu ý:** Nên dành thời gian thật sự cho bản thân: một thú vui đều đặn, vận động, ngủ đủ. Học cách từ chối bớt việc không phải của mình. Có Thiên Đức, Nguyệt Đức, Hóa Khoa, Tả Phù, Hữu Bật hội về thì tâm dễ lắng; giữ nếp sống chừng mực giúp phần phúc của Thiên Tướng trở lại.
