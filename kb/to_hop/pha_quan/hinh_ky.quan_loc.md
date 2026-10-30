---
key: to_hop.pha_quan_hinh_ky.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.159 (Phá Quân hãm ở Quan Lộc gặp Hình Kỵ), tr.40 (Phá Quân vào Quan Lộc chủ thanh bần); phần còn lại theo thông lệ']
book_notes:
- 'tr.159: Phá Quân hãm ở Quan Lộc gặp Hình Kỵ, sách cho có lúc phải đi xin ăn ngoài đường.'
scope: quan_loc
when:
  all:
  - palace_has: pha_quan
  - brightness_in: {star: pha_quan, levels: [H]}
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: mao, stars: {mao: ['pha_quan:H', 'liem_trinh:H', hoa_ky], hoi: [thien_hinh]}}
- {expect: false, at: tuat, stars: {tuat: ['pha_quan:V', hoa_ky], ngo: [thien_hinh]}, note: Phá Quân không hãm}
---
**Tính chất:** Phá Quân hãm ở Quan Lộc vốn chủ công danh thanh bần, nghề nghiệp nhiều xáo trộn. Gặp Thiên Hình và Hóa Kỵ, sách cho là sự nghiệp có lúc sa sút nặng, phải chật vật lo từng bữa. Đây là thế nặng nhất của Phá Quân ở cung này.

**Biểu hiện:** Hay đổi việc, mỗi lần đổi lại phải bắt đầu từ đầu. Dễ va chạm với cấp trên, đồng nghiệp; vướng kỷ luật, hợp đồng, giấy phép hoặc tranh chấp quyền lợi nơi làm việc. Có giai đoạn mất việc, thu nhập đứt quãng, phải nhận việc tạm. Khởi nghiệp dễ vấp chuyện pháp lý, thủ tục.

**Cần lưu ý:** Nên đọc kỹ hợp đồng lao động, quy định nơi làm; tìm hiểu kỹ pháp lý trước khi tự mở cơ sở. Một nghề tay nghề vững, làm bền thường giữ được hơn chạy theo việc nhiều rủi ro. Giữ khoản dự phòng cho những lúc đứt thu nhập. Có Hóa Lộc, Hóa Quyền, Lộc Tồn, Văn Xương, Văn Khúc hội về thì đỡ hơn nhiều; thêm Kình Dương, Linh Tinh thì càng khó.
