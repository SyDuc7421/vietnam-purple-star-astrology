---
key: to_hop.chung_loc_ton_sat.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.78 (Lộc Tồn ở Thiên Di: ra ngoài y lộc toại tâm; gặp Kình Đà, Linh Hỏa, Không Kiếp: thường bị thua thiệt); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - {palace_has: loc_ton}
  - palace_has_any: [hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["loc_ton", "dia_khong"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["loc_ton"]}}
---
**Tính chất:** Lộc Tồn ở Thiên Di vốn là ra ngoài có của, nhưng gặp sát tinh thì sách cho là hay bị thua thiệt. Kình Dương, Đà La luôn kề hai bên Lộc Tồn nên không tính; ở đây xét Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp đồng cung.

**Biểu hiện:** Làm ăn ở ngoài có thu nhưng hay bị chia phần, bị ép giá hoặc bị người ta lợi dụng lòng tin. Tiền kiếm được ở xa dễ hao vào việc phát sinh.

**Cần lưu ý:** Nên thỏa thuận rõ về chia lợi trước khi làm. Giữ một phần thu nhập ở tài khoản riêng và không cho vay khi vừa quen.
