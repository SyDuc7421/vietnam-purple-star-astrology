---
key: to_hop.pha_quan_hoa_linh.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.40 (Phá Quân với Hỏa Linh bôn ba lao đao; cùng Liêm Trinh và Hỏa Linh đồng độ vất vả), tr.165 (phú nôm: Phá cùng Linh Hỏa bôn ba lo đói no); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [hoa_tinh, linh_tinh]
  - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: dan, stars: {dan: ['pha_quan:H', linh_tinh], tuat: [hoa_tinh]}}
- {expect: true, at: ty, stars: {ty: ['pha_quan:M', hoa_tinh, linh_tinh]}}
- {expect: false, at: dan, stars: {dan: ['pha_quan:H', linh_tinh]}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Phá Quân thủ Mệnh vốn ưa thay đổi; Hỏa Tinh, Linh Tinh là lửa, chủ nóng vội, bột phát. Sách cho Phá Quân gặp hai sao này là đời bôn ba, vất vả, lao đao, lắm lúc phải lo từng đồng. Cùng Liêm Trinh (Mão, Dậu) thì sách nhắc riêng là vất vả hơn. Phá Quân miếu vượng thì phần bôn ba thành năng lực xông xáo; hãm thì nặng về lận đận.

**Biểu hiện:** Ít khi yên một chỗ: đổi chỗ ở, đổi việc, đi lại nhiều. Làm việc theo cảm hứng, lúc hăng thì làm ngày đêm, lúc chán thì bỏ ngang. Thu nhập lên xuống thất thường, vừa có đã tiêu vào việc mới. Tính nóng, dễ bốc hỏa trong lời nói, sau lại hối. Thường phải tự thân lăn lộn, ít được ngồi yên hưởng thành quả.

**Cần lưu ý:** Nên chọn một hướng chính và đi đủ lâu để tích lũy, tránh nhảy việc liên tục. Giữ một khoản dự phòng cho giai đoạn chững lại. Học cách xả nóng trước khi nói. Có Lộc Tồn, Hóa Lộc, Hóa Khoa, Tả Phù, Hữu Bật hội về thì vất vả mà có thành quả; thêm Kình Dương, Đà La, Địa Không, Địa Kiếp thì càng nên làm chậm mà chắc.
