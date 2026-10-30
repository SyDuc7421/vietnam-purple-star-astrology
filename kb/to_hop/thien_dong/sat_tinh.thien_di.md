---
key: to_hop.thien_dong_sat_tinh.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.77 (Thiên Đồng ở Thiên Di bị Dương Đà, Linh Hỏa, Không Kiếp thì ở ngoài không toại chí); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has: thien_dong
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
    - all:
      - palace_has_any: [dia_khong, dia_kiep]
      - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: ti, stars: {ti: ['thien_dong:M', da_la]}}
- {expect: true, at: ti, stars: {ti: ['thien_dong:M', hoa_tinh], dau: [linh_tinh]}, note: Hỏa Linh}
- {expect: false, at: ti, stars: {ti: ['thien_dong:M'], hoi: [kinh_duong]}, note: Kình Dương chỉ ở đối cung}
- {expect: false, at: ti, stars: {ti: ['thien_dong:M', hoa_tinh]}, note: thiếu Linh Tinh}
---
**Tính chất:** Thiên Đồng ở Thiên Di vốn được quý nhân giúp khi ra ngoài, nhờ tính dễ hòa. Kình Dương, Đà La (va chạm, kéo dài), Hỏa Tinh, Linh Tinh (nóng vội, bất ngờ), Địa Không, Địa Kiếp (hụt, mất) phá vào thì cái thuận ấy bị cắt: sách cho là ở ngoài không toại chí. Thiên Đồng miếu vượng thì chỉ là trắc trở; hãm thì rõ hơn.

**Biểu hiện:** Đi xa, đổi môi trường thường không được như kỳ vọng: kế hoạch ở nơi mới chậm, người hứa giúp không giúp được trọn, chi phí phát sinh. Dễ gặp người lợi dụng sự dễ tính của mình. Đi lại hay có chuyện lỉnh kỉnh: lỡ chuyến, thất lạc đồ, giấy tờ trục trặc. Ở chỗ quen thì làm ăn ổn hơn ở chỗ lạ.

**Cần lưu ý:** Trước khi chuyển nơi ở hay làm ăn xa, nên tìm hiểu kỹ và có phương án dự phòng; giữ giấy tờ, tiền bạc cẩn thận khi đi đường. Không nên vội tin lời hứa của người mới quen. Có Thiên Khôi, Thiên Việt, Tả Phù, Hữu Bật hội về thì vẫn gặp người giúp đúng lúc.
