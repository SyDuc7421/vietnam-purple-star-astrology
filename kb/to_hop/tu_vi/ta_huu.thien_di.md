---
key: to_hop.tu_vi_ta_huu.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.77 (Tử Vi, Tả Hữu ở Thiên Di: ra ngoài được quý nhân phù trợ); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has: tu_vi
  - palace_has_any: [ta_phu, huu_bat]
  - tam_phuong_has_all: [ta_phu, huu_bat]
tests:
- {expect: true, at: ti, stars: {ti: ['tu_vi:M', 'that_sat:V', ta_phu], dau: [huu_bat]}}
- {expect: false, at: ti, stars: {ti: ['tu_vi:M', 'that_sat:V', ta_phu]}, note: thiếu Hữu Bật}
---
**Tính chất:** Tả Phù, Hữu Bật là hai sao phò tá. Tử Vi ở Thiên Di có Tả Hữu thì như người đứng đầu ra ngoài có tùy tùng: sách cho là xuất ngoại được quý nhân giúp, phát phúc.

**Biểu hiện:** Ra ngoài xã hội, đi xa, làm việc ở nơi khác dễ gặp người có vị thế đỡ đầu, giới thiệu, mở đường. Quan hệ đối tác rộng, đến đâu cũng có người sẵn lòng hỗ trợ. Công việc gắn với đối ngoại, đi công tác, mở chi nhánh, làm ăn xa thường thuận hơn ở yên một chỗ. Ở ngoài được nể hơn ở nhà; nhiều cơ hội đến từ người quen của người quen.

**Cần lưu ý:** Nên chủ động giữ liên lạc, đền đáp người đã giúp để mạng lưới bền. Đừng ỷ vào người đỡ mà bỏ qua chuẩn bị của mình. Có Thiên Khôi, Thiên Việt, Hóa Khoa thì càng gặp người tốt; gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì trợ lực giảm, nên kiểm chứng người mới quen trước khi hợp tác.
