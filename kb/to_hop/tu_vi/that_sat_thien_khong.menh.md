---
key: to_hop.tu_vi_that_sat_thien_khong.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.22 (Tử Vi, Thất Sát gặp Thiên Không: hư danh, hưởng tiếng cha ông); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: [tu_vi, that_sat]
  - tam_phuong_has_any: [thien_khong]
tests:
- {expect: true, at: hoi, stars: {hoi: ['tu_vi:V', 'that_sat:V', thien_khong]}}
- {expect: true, at: ti, stars: {ti: ['tu_vi:M', 'that_sat:V'], hoi: [thien_khong]}, note: Thiên Không xung chiếu}
- {expect: false, at: hoi, stars: {hoi: ['tu_vi:V', 'that_sat:V']}, note: thiếu Thiên Không}
---
**Tính chất:** Tử Vi cùng Thất Sát vốn là bộ sao của quyền lực và hành động. Thiên Không làm trống, làm hụt, nên sách cho rằng danh có mà thực không nhiều: phần được hưởng chủ yếu là tiếng tăm, nền nếp của cha ông để lại.

**Biểu hiện:** Được biết đến, có danh xưng, chức danh, nhưng quyền thực và thu nhập không tương xứng với tiếng. Hay có kế hoạch lớn mà thiếu người, thiếu vốn để làm tới nơi. Bước đầu thuận nhờ gia đình, quan hệ của cha mẹ, về sau phải tự chứng minh. Có xu hướng lý tưởng hóa, thích bàn chuyện lớn, chuyện triết lý hơn việc tỉ mỉ; dễ hụt hẫng khi thực tế không như kỳ vọng.

**Cần lưu ý:** Gắn danh với việc cụ thể, đo bằng kết quả; tích lũy chuyên môn để không phụ thuộc tên tuổi. Không nên dựa vào danh tiếng gia đình để vay mượn, bảo lãnh. Có Hóa Quyền, Hóa Lộc, Lộc Tồn hội về thì có thực hơn; thêm Địa Không, Địa Kiếp thì càng hụt.
