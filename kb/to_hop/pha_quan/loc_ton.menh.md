---
key: to_hop.pha_quan_loc_ton.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.40 (Lộc Tồn giải được tính điên của Phá Quân); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: pha_quan
  - tam_phuong_has_any: [loc_ton]
tests:
- {expect: true, at: ty, stars: {ty: ['pha_quan:M', loc_ton]}}
- {expect: true, at: dan, stars: {dan: ['pha_quan:H'], than: [loc_ton]}, note: Lộc Tồn xung chiếu}
- {expect: false, at: dan, stars: {dan: ['pha_quan:H'], mao: [loc_ton]}, note: Lộc Tồn ở ngoài tam phương}
---
**Tính chất:** Phá Quân thủ Mệnh có cái máu liều, bốc đồng, thích phá rào. Sách cho Lộc Tồn là sao giải được tính "điên" ấy: Lộc Tồn chủ giữ, chủ tích lũy, cẩn trọng, nên kéo Phá Quân về phía thực tế. Lộc Tồn đồng cung thì rõ nhất; ở tam hợp hay xung chiếu thì vẫn có tác dụng. Khi Phá Quân hãm, Lộc Tồn chủ yếu là giữ cho khỏi hao, chưa hẳn đem lại thuận lợi.

**Biểu hiện:** Vẫn dám đổi mới, dám làm việc người khác ngại, nhưng biết tính lời lỗ trước khi lao vào. Có lúc nóng nhưng nguội nhanh, không để cơn giận phá hỏng việc lớn. Biết giữ tiền hơn những người Phá Quân khác, có của để dành sau mỗi lần thay đổi. Thường thành công nhờ kết hợp được ý tưởng mới với cách làm chắc chắn.

**Cần lưu ý:** Lộc Tồn đi kèm Kình Dương, Đà La ở hai bên nên vẫn có lúc bị kẹp giữa áp lực; nên giữ nhịp làm việc đều. Đừng để sự cẩn trọng thành chần chừ đúng lúc cần quyết. Có thêm Hóa Lộc, Hóa Quyền, Hóa Khoa thì sách cho là tốt dị thường; gặp Địa Không, Địa Kiếp thì phần giữ của yếu đi.
