---
key: to_hop.thien_co_luong_hinh_ky.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.24 (Cơ Lương thủ Mệnh thêm cát tinh thì phú quý, gặp Thiên Hình, Hóa Kỵ dễ chán thế lụy), tr.23 (Thiên Cơ gặp lúc bất đắc chí ưa ở ẩn); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: [thien_co, thien_luong]
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: thin, stars: {thin: ['thien_co:B', 'thien_luong:M', thien_hinh], tuat: [hoa_ky]}}
- {expect: false, at: thin, stars: {thin: ['thien_co:B', 'thien_luong:M', thien_hinh]}, note: thiếu Hóa Kỵ}
- {expect: false, at: tuat, stars: {tuat: ['thien_co:B', 'thien_luong:M'], thin: [hoa_ky, thien_hinh]}, note: Hình Kỵ đều ở ngoài cung}
---
**Tính chất:** Thiên Cơ, Thiên Lương đồng cung ở Thìn, Tuất là trí tuệ đi với đạo lý, giỏi bàn luận; sách cho thêm cát tinh thì phú quý. Gặp Thiên Hình (khắc chế, kỷ luật) và Hóa Kỵ (vướng mắc) thì sách nói dễ chán cảnh đời, nghiêng về tu tập.

**Biểu hiện:** Sớm suy nghĩ về lẽ sống, đúng sai; nghiêm với mình, khắt khe với người. Thấy chuyện trái tai gai mắt khó im lặng, góp ý thẳng nên dễ va chạm, bị hiểu lầm rồi rút lui. Hay có những giai đoạn muốn rời cuộc cạnh tranh, sống đơn giản, tìm đến thiền, tôn giáo, triết học. Hợp việc cần lý lẽ và nguyên tắc: pháp chế, thanh tra, giảng dạy, tư vấn, nghiên cứu.

**Cần lưu ý:** Chọn môi trường coi trọng nguyên tắc để cái thẳng thành thế mạnh; nói lý nên kèm tình. Khi chán nản kéo dài nên chia sẻ với người tin cậy thay vì tự thu mình. Có Hóa Khoa, Hóa Lộc, Văn Xương, Văn Khúc hội về thì vẫn giữ được đường công danh; thêm Địa Không, Địa Kiếp thì xu hướng xa lánh thế sự rõ hơn.
