---
key: to_hop.tu_vi_tu_sat.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.21 (Tử Vi tụ với Kình Dương, Hỏa Tinh, Linh Tinh), tr.22 (Tử Vi Mão Dậu gặp Tứ Sát), tr.65 (bài ca Mệnh: Dương Đà Hỏa Linh hội); phần còn lại theo thông lệ']
book_notes:
- 'tr.21: Tử Vi tụ với Kình Dương, Hỏa Tinh, Linh Tinh sách ví như chơi với phường trộm cắp, du thủ du thực.'
- 'tr.65: Tử Vi thủ Mệnh gặp Dương Đà Hỏa Linh sách cho chỉ nên vào chùa; thêm Thất Sát thì hay lừa dối, cô độc.'
- 'tr.22: Tử Vi Mão Dậu bị Tứ Sát và Kiếp Không vây, sách cho đi tu là hơn.'
scope: menh
when:
  all:
  - palace_has: tu_vi
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 3, where: tam_phuong}
tests:
- {expect: true, at: mao, stars: {mao: ['tu_vi:B', 'tham_lang:H', hoa_tinh], mui: [kinh_duong], dau: [da_la]}}
- {expect: false, at: mao, stars: {mao: ['tu_vi:B', 'tham_lang:H', hoa_tinh], mui: [kinh_duong]}, note: chỉ có hai sát tinh}
- {expect: false, at: mao, stars: {mao: ['tu_vi:B', 'tham_lang:H'], mui: [kinh_duong], dau: [da_la], hoi: [hoa_tinh]}, note: không sát tinh nào trong cung Mệnh}
---
**Tính chất:** Tử Vi là sao chủ, cần người phò tá mới dùng được uy. Khi Kình Dương, Đà La, Hỏa Tinh, Linh Tinh tụ nhiều quanh Mệnh (ít nhất ba sao, có sao ngay trong cung), sách ví như người đứng đầu bị kẻ xấu vây: uy vẫn còn nhưng dễ bị kéo đi sai hướng. Tử Vi miếu vượng còn chế được phần nào Hỏa Tinh, Linh Tinh; ở Mão, Dậu (bình, cùng Tham Lang) thì nặng hơn.

**Biểu hiện:** Muốn làm chủ, thích được nể, nhưng dễ kết giao với nhóm bạn ăn chơi, làm ăn không đứng đắn, giao du rộng mà lẫn lộn. Tính nóng, quyết vội, hứa nhiều mà khó giữ. Tiền đến đi nhanh, khó tích. Trải qua vài lần vấp, nhiều người chán cảnh tranh giành, quay sang tu tập, tâm linh, tìm sự tĩnh tại.

**Cần lưu ý:** Chọn bạn, chọn cộng sự kỹ; đặt nguyên tắc rõ trong tiền bạc và lời hứa, đừng để người khác mượn danh mình. Có Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt hội về thì như có người giỏi bên cạnh, sát tinh bị chế bớt. Gặp thêm Địa Không, Địa Kiếp thì xu hướng xa rời đời thường càng rõ.
