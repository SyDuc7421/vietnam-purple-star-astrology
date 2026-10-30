---
key: to_hop.vu_khuc_hoa_linh.phuc_duc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.84 (Vũ Khúc ở Phúc Đức gặp Hỏa Linh tốt); phần còn lại theo thông lệ']
scope: phuc_duc
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [hoa_tinh, linh_tinh]
  - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: thin, stars: {thin: ['vu_khuc:M', linh_tinh], than: [hoa_tinh]}}
- {expect: false, at: thin, stars: {thin: ['vu_khuc:M', linh_tinh]}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Hỏa Tinh, Linh Tinh thường là sát tinh, nhưng sách cho Vũ Khúc ở Phúc Đức gặp Hỏa Linh lại tốt. Vũ Khúc hành kim cần lửa rèn mới thành đồ dùng: áp lực từ Hỏa Linh biến thành sức bật tinh thần chứ không làm hao phúc.

**Biểu hiện:** Tinh thần chịu được sức ép: càng gặp việc gấp, việc khó càng tỉnh táo, coi thử thách là động lực. Ít khi buông xuôi, sau mỗi lần vấp lại đứng dậy nhanh. Trong họ hàng thường có người tự lực đi lên từ hoàn cảnh khó, để lại nếp sống cần cù. Niềm vui đến từ việc làm được, tự tay gây dựng hơn là hưởng thụ nhàn rỗi.

**Cần lưu ý:** Quen sống trong nhịp căng nên dễ quên nghỉ: nên có thời gian thư giãn thật sự, ngủ đủ. Tính nóng có lúc bùng lên, nên tập dừng lại trước khi phản ứng. Gặp thêm Kình Dương, Đà La hay Địa Không, Địa Kiếp thì cái tốt giảm, phải lo nghĩ nhiều hơn.
