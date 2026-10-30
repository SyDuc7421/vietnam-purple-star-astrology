---
key: to_hop.thien_co_sat_tinh.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.77 (Thiên Cơ ở Thiên Di bị Dương Đà, Linh Hỏa thì ra ngoài gặp nhiều bất trắc); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has: thien_co
  - any:
    - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
    - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_co:M', kinh_duong]}}
- {expect: true, at: ngo, stars: {ngo: ['thien_co:M'], ty: [hoa_tinh], tuat: [linh_tinh]}, note: hai sát tinh chiếu về}
- {expect: false, at: ngo, stars: {ngo: ['thien_co:M'], ty: [hoa_tinh]}, note: chỉ một sát tinh xung chiếu}
---
**Tính chất:** Ở Thiên Di, Thiên Cơ cho người ra ngoài nhanh nhạy, hay gặp quý nhân. Sách nói nếu bị Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì ra ngoài phải đối đầu nhiều chuyện bất trắc: sát tinh làm cái động của Thiên Cơ thành xáo trộn. Thiên Cơ hãm thì bôn ba nhiều; miếu vượng thì vẫn xoay xở được, chỉ vất vả hơn.

**Biểu hiện:** Đi lại nhiều mà kế hoạch hay đổi phút chót: lỡ chuyến, trễ hẹn, thất lạc đồ, giấy tờ trục trặc. Ở môi trường mới dễ gặp cạnh tranh, người khó chịu, lời qua tiếng lại; có lúc gặp người hứa nhiều làm ít. Làm việc ở xa hay phải tự giải quyết sự cố một mình, ít người chống lưng.

**Cần lưu ý:** Đi xa nên chuẩn bị kỹ: dự phòng thời gian, kiểm tra giấy tờ, giữ đồ quan trọng bên mình; cẩn thận khi lái xe, đi đêm. Hợp tác với người mới quen nên tìm hiểu kỹ trước khi ký kết. Có Thiên Khôi, Thiên Việt, Tả Phù, Hữu Bật, Hóa Khoa hội về thì vẫn có người giúp lúc khó; thêm Hóa Kỵ thì dễ vướng thị phi nơi đất khách.
