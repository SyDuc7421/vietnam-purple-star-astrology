---
key: to_hop.thien_tuong_ta_huu.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.35 (Tả Hữu hộ vệ Thiên Tướng nắm chức quyền lớn), tr.79 (Thiên Tướng ở Quan Lộc cùng Xương Khúc, Tả Hữu hiển vinh); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: thien_tuong
  - palace_has_any: [ta_phu, huu_bat]
  - tam_phuong_has_all: [ta_phu, huu_bat]
tests:
- {expect: true, at: dan, stars: {dan: ['thien_tuong:M', vu_khuc, ta_phu], ngo: [huu_bat]}}
- {expect: false, at: dan, stars: {dan: ['thien_tuong:M', vu_khuc], ngo: [ta_phu, huu_bat]}, note: Tả Hữu đều ở ngoài cung}
---
**Tính chất:** Thiên Tướng ở Quan Lộc vốn là chỗ sao này phát huy nhất: giữ kỷ cương, giữ quy trình, được giao quyền. Có Tả Phù, Hữu Bật hội về thì sách cho là hiển vinh, vì cái "ấn" có người hai bên đỡ, quyền không bị cô lập. Miếu vượng (Tý, Ngọ, Dần, Thân, Thìn, Tuất) thì rõ nhất; hãm ở Mão, Dậu thì vẫn đỡ được phần thành bại thất thường.

**Biểu hiện:** Sự nghiệp đi lên nhờ được tiến cử, đề bạt hơn là nhờ tranh đua; thường được giữ vai phó, trưởng nhóm, chánh văn phòng, người điều phối giữa nhiều bộ phận. Làm việc nhóm hiệu quả, biết dùng người, có cấp dưới trung thành. Hợp tổ chức có hệ thống rõ ràng như hành chính, nhân sự, pháp chế, quản lý dự án, đơn vị lớn có nhiều phòng ban. Khi chuyển việc thường có người cũ kéo theo hoặc giới thiệu.

**Cần lưu ý:** Thành công gắn với tập thể nên cần ghi nhận công người khác, tránh để cấp dưới thấy bị lấn công. Giữ quan hệ tốt với người đã đề bạt mình nhưng không nên vì nể mà ký duyệt việc chưa rõ. Gặp thêm Kình Dương, Đà La, Địa Không, Địa Kiếp thì người giúp dễ đổi lòng, nên giữ giấy tờ, quy trình minh bạch.
