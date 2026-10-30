---
key: to_hop.pha_quan_hinh_ky.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.40 (Phá Quân cùng Hình Kỵ đồng độ); phần còn lại theo thông lệ']
book_notes:
- 'tr.40: Phá Quân cùng Hình Kỵ đồng độ, sách đoán suốt đời tai nạn.'
scope: menh
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: dan, stars: {dan: ['pha_quan:H', hoa_ky], ngo: [thien_hinh]}}
- {expect: true, at: ngo, stars: {ngo: ['pha_quan:M', thien_hinh], ty: [hoa_ky]}, note: Hóa Kỵ xung chiếu}
- {expect: false, at: dan, stars: {dan: ['pha_quan:H', hoa_ky]}, note: thiếu Thiên Hình}
---
**Tính chất:** Phá Quân thủ Mệnh vốn là sao phá cũ dựng mới, ưa xông pha. Gặp Thiên Hình (cứng, sắc, dễ va chạm) và Hóa Kỵ (vướng, tắc, thị phi), sách cho là đời hay gặp chuyện trắc trở bất ngờ. Phá Quân hãm thì rõ hơn; miếu vượng thì thường chỉ là những phen va vấp mà vượt qua được.

**Biểu hiện:** Tính nóng, quyết nhanh, làm trước nghĩ sau nên dễ vấp vào rắc rối: tranh cãi, hiểu lầm kéo dài, giấy tờ vướng víu, việc đang chạy bị khựng lại. Hay chọn đường khó, việc nhiều rủi ro; thân thể dễ có va quệt, trầy xước, thương tích nhỏ do vội vàng. Lời nói thẳng, sắc nên dễ mang tiếng là gắt, khó gần, đôi khi bị người khác đổ lỗi.

**Cần lưu ý:** Tập chậm lại một nhịp trước khi quyết, nhất là việc có giấy tờ, ký kết, nên đọc kỹ. Cẩn thận khi lái xe, làm việc với máy móc, đồ sắc. Có Lộc Tồn, Hóa Khoa, Thiên Giải, Giải Thần hội về thì nhẹ đi nhiều; thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì càng nên giữ an toàn.
