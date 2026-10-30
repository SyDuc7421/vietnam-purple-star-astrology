---
key: to_hop.thai_am_da_hoa.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.68 (Nam mệnh Thái Âm ca: Thái Âm hãm gặp Đà La, Hỏa Tinh thì khốn cùng, hợp đường tu hành); phần còn lại theo thông lệ']
book_notes:
- 'tr.68: Thái Âm hãm gặp Đà Hỏa sách đoán định khốn cùng, chỉ nên làm tăng đạo, vào cửa không môn mới thong dong.'
scope: menh
when:
  all:
  - palace_has: thai_am
  - brightness_in: {star: thai_am, levels: [H]}
  - palace_has_any: [da_la, hoa_tinh]
  - tam_phuong_has_all: [da_la, hoa_tinh]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thai_am:H', thien_dong, 'hoa_tinh:M'], tuat: ['da_la:D']}}
- {expect: false, at: ngo, stars: {ngo: ['thai_am:H', thien_dong, 'hoa_tinh:M']}, note: thiếu Đà La}
- {expect: false, at: hoi, stars: {hoi: ['thai_am:M', 'da_la:H'], mao: ['hoa_tinh:D']}, note: Thái Âm miếu}
---
**Tính chất:** Bài ca Thái Âm cho nam mệnh nói: Thái Âm hãm ở giữa ác tinh, gặp Đà La và Hỏa Tinh thì đời nhiều chật vật, chỉ hợp đường tu hành mới thong dong. Ý là Thái Âm hãm vốn yếu sức, Đà La kéo dài, trì trệ, Hỏa Tinh nóng nảy, bốc đồng; hai lực đó làm người khó theo đuổi đường danh lợi thông thường, nhưng lại hợp với đời sống tinh thần, chuyên môn tĩnh.

**Biểu hiện:** Làm việc gì cũng hay gặp trở ngại giữa chừng, kế hoạch phải làm lại nhiều lần. Tính lúc chậm chạp, dằn vặt, lúc bộc phát rồi hối hận. Tiền bạc hay thiếu trước hụt sau, khó tích lũy nếu chạy theo làm ăn nhanh. Ngược lại, khi theo nghề cần kiên nhẫn, công việc thầm lặng, nghiên cứu, chăm sóc người khác hoặc sinh hoạt tâm linh, tôn giáo thì tâm an và đời sống ổn hơn hẳn.

**Cần lưu ý:** Nên chọn hướng đi bền, ít cạnh tranh gay gắt, tránh làm ăn mạo hiểm hay vay mượn lớn. Tập điều tiết cảm xúc: thiền, đọc sách, sinh hoạt cộng đồng tinh thần rất hợp. Có Hóa Khoa, Thiên Lương, Lộc Tồn hội về thì đỡ vất vả; thêm Kình Dương, Linh Tinh thì trở ngại nhiều hơn.
