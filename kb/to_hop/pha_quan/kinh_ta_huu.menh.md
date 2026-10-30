---
key: to_hop.pha_quan_kinh_ta_huu.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.164 (phú nôm: Phá, Kình, Tả Hữu ở Mão Dậu); phần còn lại theo thông lệ']
book_notes:
- 'tr.164: Phá Quân, Kình Dương, Tả Hữu ở Mão Dậu, phú nôm cho là loạn quân.'
scope: menh
when:
  all:
  - palace_has: pha_quan
  - branch_in: [mao, dau]
  - palace_has_any: [kinh_duong, ta_phu, huu_bat]
  - tam_phuong_has_any: [kinh_duong]
  - tam_phuong_has_all: [ta_phu, huu_bat]
tests:
- {expect: true, at: mao, stars: {mao: ['pha_quan:H', 'liem_trinh:H', kinh_duong], mui: [ta_phu], hoi: [huu_bat]}}
- {expect: false, at: mao, stars: {mao: ['pha_quan:H', 'liem_trinh:H', kinh_duong], mui: [ta_phu]}, note: thiếu Hữu Bật}
- {expect: false, at: dan, stars: {dan: ['pha_quan:H', kinh_duong], ngo: [ta_phu], tuat: [huu_bat]}, note: không ở Mão Dậu}
---
**Tính chất:** Phá Quân ở Mão, Dậu đi cùng Liêm Trinh, cả hai đều hãm, sách cho là thế không hay. Thêm Kình Dương (cương, tranh đoạt) và Tả Phù, Hữu Bật (có người theo, có phe cánh), phú nôm cho là kiểu người làm loạn: có sức kéo người theo mình để chống lại trật tự sẵn có.

**Biểu hiện:** Có khí chất thủ lĩnh, nói được người khác nghe, dễ tập hợp một nhóm quanh mình. Nhưng hay đứng về phía chống đối: phản đối cấp trên, tách nhóm, lập phe riêng, làm theo luật của mình. Trong tập thể dễ thành người gây xáo trộn, va chạm với quản lý. Nếu có lý tưởng đúng thì là người dám đứng ra đòi thay đổi.

**Cần lưu ý:** Nên dùng sức tập hợp vào việc xây dựng (lập nhóm, khởi nghiệp, tổ chức cộng đồng) thay vì đối đầu. Trước khi kéo người khác theo mình nên cân nhắc hậu quả cho cả nhóm, tìm hiểu kỹ quy định, pháp lý. Có Hóa Khoa, Thiên Khôi, Thiên Việt hội về thì thành người cải cách có uy tín; thêm Hóa Kỵ, Thiên Hình thì dễ vướng thị phi, kỷ luật.
