---
key: combo.vu_khuc_hoa_quyen.menh
version: 5
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.66 (Vũ Khúc thủ Mệnh hóa Quyền, có cát tinh thì tốt, chí khí hơn người); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: vu_khuc
  - transforms: {transformation: hoa_quyen, star: vu_khuc}
tests:
- {expect: true, at: ngo, stars: {ngo: ['vu_khuc:V', 'thien_phu:M', 'hoa_quyen@vu_khuc']}}
- {expect: false, at: ngo, stars: {ngo: ['vu_khuc:V', 'thien_phu:M', 'hoa_quyen@thien_phu']}, note: Hóa Quyền của sao khác}
- {expect: false, at: ngo, stars: {ngo: ['vu_khuc:V', 'thien_phu:M'], ty: ['hoa_quyen@vu_khuc']}, note: Hóa Quyền ở đối cung}
---
**Tính chất:** Vũ Khúc thủ Mệnh vốn cương nghị, quả quyết. Khi Hóa Quyền đồng cung (sách nói Vũ Khúc hóa Quyền), sách cho là chí khí và tinh thần hơn người; có cát tinh hội về thì phúc lộc đầy đủ. Quyền làm cái cứng của Vũ Khúc có hướng: không chỉ là tính khí mà thành năng lực nắm việc.

**Biểu hiện:** Có khả năng cầm trịch: được giao quản tiền, quản người, đứng đầu nhóm từ sớm. Nói có trọng lượng, quyết định dứt khoát, chịu trách nhiệm đến cùng. Trong gia đình thường là người lo kinh tế chính, giữ quyền chi tiêu. Hợp làm chủ, quản lý tài chính, điều hành.

**Cần lưu ý:** Quyền nhiều dễ thành độc đoán: nên lắng nghe góp ý, chia quyền cho người đáng tin. Sách nói nếu có Đại Hao, Tiểu Hao và sát tinh xung phá thì dù có của cũng dễ lụn bại, nên khi đó càng phải giữ chắc tài chính. Có Lộc Tồn, Hóa Lộc, Tả Phù, Hữu Bật thì càng tốt.
