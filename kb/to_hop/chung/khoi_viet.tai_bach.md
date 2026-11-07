---
key: to_hop.chung_khoi_viet.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (Thiên Khôi, Thiên Việt ở Tài Bạch: sống trong sự thanh cao mà vẫn phong túc, tiền bạc dễ kiếm); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has_any: [thien_khoi, thien_viet]
  - not:
      palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["thien_khoi"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["thien_khoi", "da_la"]}}
---
**Tính chất:** Sách cho Thiên Khôi, Thiên Việt ở Tài Bạch là thanh cao mà vẫn đủ đầy, tiền dễ kiếm. Đây là sao quý nhân, nên tiền đến qua học vấn, vị trí và người giới thiệu.

**Biểu hiện:** Thu nhập từ nghề cần chuyên môn, được trả tốt nhờ uy tín. Có người giới thiệu những khoản việc đúng lúc cần.

**Cần lưu ý:** Vì ngại nói chuyện tiền nên có thể tự định giá thấp. Nên biết mặt bằng thu nhập của ngành và nói rõ mức mong muốn.
