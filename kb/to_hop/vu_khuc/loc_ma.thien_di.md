---
key: to_hop.vu_khuc_loc_ma.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.27 (Vũ Khúc gặp Lộc Mã phát tài nơi xa), tr.77 (Vũ Khúc ở Thiên Di); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [loc_ton, hoa_loc, thien_ma]
  - tam_phuong_has_any: [loc_ton, hoa_loc]
  - tam_phuong_has_any: [thien_ma]
tests:
- {expect: true, at: dan, stars: {dan: ['vu_khuc:V', 'thien_tuong:M', thien_ma, loc_ton]}}
- {expect: false, at: dan, stars: {dan: ['vu_khuc:V', 'thien_tuong:M', thien_ma]}, note: thiếu Lộc}
---
**Tính chất:** Thiên Di là cung của đường ra ngoài. Vũ Khúc ở đây đã chủ người làm ăn bên ngoài; thêm Lộc (Lộc Tồn hoặc Hóa Lộc) và Thiên Mã, sách nói rõ là phát tài ở nơi xa quê. Lộc và Mã cùng cung thì sức mạnh rõ nhất.

**Biểu hiện:** Ra ngoài gặp vận làm ăn: đi xa lập nghiệp, sống ở thành phố khác hay nước ngoài thì dễ khá hơn ở quê. Hợp việc có tính lưu động: thương mại, vận tải, đại diện vùng, công việc nay đây mai đó. Quen biết ở bên ngoài thường mang lại mối làm ăn cụ thể, có tiền chứ không chỉ là xã giao.

**Cần lưu ý:** Đi nhiều thì sức khỏe và gia đình dễ bị lơ: nên giữ nhịp nghỉ ngơi và liên lạc đều với người nhà. Hợp đồng, giấy tờ ở nơi lạ nên tìm hiểu kỹ trước khi ký. Thiên Mã gặp Tuần, Triệt hoặc Đà La thì việc đi lại hay trục trặc, nên lên kế hoạch dư thời gian.
