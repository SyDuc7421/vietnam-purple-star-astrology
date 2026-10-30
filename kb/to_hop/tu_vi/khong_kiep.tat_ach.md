---
key: to_hop.tu_vi_khong_kiep.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Tử Vi ở Tật Ách bị Không Kiếp: sách nhắc về tim); phần còn lại theo thông lệ']
book_notes:
- 'tr.90: Tử Vi ở Tật Ách bị Không Kiếp sách cho hay có bệnh tim.'
scope: tat_ach
when:
  all:
  - palace_has: tu_vi
  - palace_has_any: [dia_khong, dia_kiep]
  - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: dan, stars: {dan: ['tu_vi:M', 'thien_phu:M', dia_kiep], than: [dia_khong]}}
- {expect: false, at: dan, stars: {dan: ['tu_vi:M', 'thien_phu:M'], than: [dia_khong, dia_kiep]}, note: Không Kiếp đều ở ngoài cung}
---
**Tính chất:** Địa Không, Địa Kiếp làm hụt, làm trống. Ở Tật Ách cùng Tử Vi, sách nhắc riêng đến tim: phần chủ của cơ thể dễ bị hụt sức. Đây là nhắc để ý, không phải lời đoán bệnh.

**Biểu hiện:** Dễ có những đợt hồi hộp, tim đập nhanh khi căng thẳng, mệt nhanh khi gắng sức, hụt hơi khi leo cao. Hay làm dồn rồi kiệt, thức khuya, bỏ bữa, nhịp sinh hoạt thất thường. Lo nghĩ nhiều, cảm giác bồn chồn trống rỗng khi việc không như ý cũng làm cơ thể khó nghỉ. Tử Vi vẫn có sức giải, nên phát hiện sớm thường xử lý được.

**Cần lưu ý:** Nên để ý nhịp tim, huyết áp; khám tim mạch khi thấy hồi hộp, đau tức ngực, khó thở kéo dài, và khám định kỳ khi có tuổi. Giữ giấc ngủ, hạn chế chất kích thích, tập đều mà vừa sức. Có Thiên Phủ, Lộc Tồn, Thiên Giải, Giải Thần hội về thì nhẹ; thêm Hỏa Tinh, Linh Tinh thì càng nên tránh căng thẳng dồn dập.
