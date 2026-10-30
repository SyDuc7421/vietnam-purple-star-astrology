---
key: to_hop.vu_khuc_hoa_linh.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.89 (Vũ Khúc gặp Hỏa, Linh ở Điền Trạch cực tốt, ruộng vườn thịnh); phần còn lại theo thông lệ']
scope: dien_trach
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [hoa_tinh, linh_tinh]
  - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: tuat, stars: {tuat: ['vu_khuc:M', linh_tinh], ngo: [hoa_tinh]}}
- {expect: false, at: tuat, stars: {tuat: ['vu_khuc:M'], ngo: [hoa_tinh], dan: [linh_tinh]}, note: Hỏa Linh đều ở ngoài cung}
---
**Tính chất:** Sách nói thẳng: Vũ Khúc ở Điền Trạch gặp Hỏa Tinh, Linh Tinh là cực tốt, nhà đất vượng thịnh. Hỏa Linh ở đây không phá mà như lửa luyện kim: tài sản được rèn qua biến động rồi thành của bền.

**Biểu hiện:** Tài sản nhà đất tăng nhanh ở một số giai đoạn: mua bán, xây sửa, mở rộng diễn ra dồn dập. Hay có nhà đất gắn với việc làm ăn như cửa hàng, xưởng, kho, hoặc bất động sản cho thuê. Nhà cửa có thể từng qua sửa chữa lớn, đổi chỗ ở, rồi mới ổn định và khang trang hơn trước.

**Cần lưu ý:** Hỏa Linh cũng là sao lửa, nên chú ý an toàn điện, bếp, phòng cháy trong nhà và nơi kinh doanh. Giao dịch nhanh thì càng phải xem kỹ giấy tờ. Gặp Địa Không, Địa Kiếp thì sách cho là lúc còn lúc hết, khi đó nên giữ chắc tài sản cốt lõi.
