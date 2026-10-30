---
key: to_hop.thien_dong_kinh_duong.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.28 (phú nôm: Thiên Đồng cùng Kình Dương tọa Ngọ là người anh hùng một phương), tr.156 (Thiên Đồng ở Ngọ mừng gặp Kình Dương, uy trấn biên ải); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - branch_in: [ngo]
  - palace_has: [thien_dong, kinh_duong]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_dong:H', 'thai_am:H', 'kinh_duong:H']}}
- {expect: false, at: ngo, stars: {ngo: ['thien_dong:H', 'thai_am:H'], ty: [kinh_duong]}, note: Kình Dương ở đối cung, không đồng cung}
- {expect: false, at: ty, stars: {ty: ['thien_dong:V', 'thai_am:M', kinh_duong]}, note: không phải cung Ngọ}
---
**Tính chất:** Thiên Đồng vốn hiền, mềm, thích yên ổn; ở Ngọ lại là đất kém của sao. Kình Dương là sao cương, quyết liệt. Sách cho riêng ở Ngọ, Thiên Đồng "mừng" gặp Kình Dương: cái cứng của Kình Dương bù cho cái mềm của Thiên Đồng, thành người có uy, dám đứng ra gánh việc ở nơi khó. Đây là trường hợp đặc biệt, khác với cách nhìn Kình Dương ở Ngọ thường bị coi là bất lợi.

**Biểu hiện:** Ngoài mặt hòa nhã nhưng khi có việc thì cứng rắn, giữ kỷ luật, không lùi. Hợp môi trường có tổ chức, cần uy và sự can đảm: lực lượng vũ trang, an ninh, quản lý tuyến đầu, công việc ở xa, nơi biên giới hoặc vùng mới mở. Danh tiếng đến từ việc giữ được chỗ đứng trong hoàn cảnh căng thẳng hơn là từ sự thuận lợi.

**Cần lưu ý:** Uy dễ thành gắt; nên giữ lời nói ôn hòa với người thân, người dưới. Cẩn thận khi làm việc với dụng cụ sắc, máy móc. Có Thiên Khôi, Thiên Việt, Hóa Quyền hội về thì uy được việc hơn; gặp thêm Đà La, Địa Không, Địa Kiếp thì va chạm nhiều, nên chọn trận đánh của mình.
