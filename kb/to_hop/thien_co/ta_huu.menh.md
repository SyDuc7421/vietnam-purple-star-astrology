---
key: to_hop.thien_co_ta_huu.menh
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.23 (Thiên Cơ hội Thiên Lương, Tả Hữu, Xương Khúc: làm văn thanh liêm, làm võ trung thành), tr.72 (bài ca Hữu Bật: Hữu Bật với Thiên Cơ là sao phụ tá, không bị Hỏa Kỵ, Dương Đà thì tài quan hơn người); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_co
  - palace_has_any: [ta_phu, huu_bat]
  - tam_phuong_has_all: [ta_phu, huu_bat]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_co:M', huu_bat], tuat: [ta_phu]}}
- {expect: false, at: ngo, stars: {ngo: ['thien_co:M', huu_bat]}, note: thiếu Tả Phù}
---
**Tính chất:** Tả Phù, Hữu Bật là sao trợ lực. Thiên Cơ có mưu, Tả Hữu có người cùng làm: sách cho làm việc văn thì thanh liêm, làm việc võ thì trung thành. Bài ca Hữu Bật cũng xếp Hữu Bật đi với Thiên Cơ vào hàng phụ tá giỏi: nếu không bị Hỏa Tinh, Hóa Kỵ, Kình Dương, Đà La phá thì tiền tài, danh vọng dễ tìm. Theo thông lệ, khi Thiên Cơ hãm thì mức này giảm.

**Biểu hiện:** Được việc nhờ biết phối hợp: nghĩ ra kế hoạch rồi có người cùng triển khai. Hay được cấp trên tin giao vai tham mưu, cấp phó, quản lý dự án, điều phối. Bạn bè, đồng nghiệp sẵn lòng góp tay, ít khi phải một mình xoay xở. Giữ chữ tín nên thường được giữ lâu ở một nơi.

**Cần lưu ý:** Dựa vào người khác nhiều thì dễ thiếu quyết đoán; nên tập tự đứng ra khi cần. Gặp Hỏa Tinh, Hóa Kỵ, Kình Dương, Đà La thì sự giúp đỡ kém bền, nên giữ thỏa thuận rõ ràng ngay từ đầu. Thêm Văn Xương, Văn Khúc, Thiên Lương thì càng thuận đường học vấn, chức vụ.
