---
key: to_hop.thai_am_van_khuc.phu_the
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.31 và tr.159 (Thái Âm đắc địa đồng Văn Khúc ở Thê cung như lên cung trăng bẻ cành quế; Văn Xương cũng vậy), tr.82 (Thái Âm miếu ở Phu Thê thêm Xương Khúc càng đẹp); phần còn lại theo thông lệ']
scope: phu_the
when:
  all:
  - palace_has: thai_am
  - brightness_in: {star: thai_am, levels: [M, V, D]}
  - palace_has_any: [van_khuc, van_xuong]
tests:
- {expect: true, at: dau, stars: {dau: ['thai_am:M', van_khuc]}}
- {expect: true, at: suu, stars: {suu: ['thai_am:V', 'thai_duong:H', van_xuong]}}
- {expect: false, at: mao, stars: {mao: ['thai_am:H', van_khuc]}, note: Thái Âm hãm}
- {expect: false, at: dau, stars: {dau: ['thai_am:M'], mao: [van_khuc]}, note: Văn Khúc chỉ xung chiếu}
---
**Tính chất:** Sách có câu phú về Thái Âm đắc địa cùng Văn Khúc (hoặc Văn Xương) ở cung Thê: ví như lên cung trăng bẻ cành quế, văn chương rạng rỡ. Thái Âm sáng cho người phối ngẫu dịu dàng, đẹp người; văn tinh đồng cung thêm học thức, tài hoa. Đây là một trong những cách đẹp nhất của Phu Thê theo sách.

**Biểu hiện:** Người phối ngẫu có học, khéo léo, có khiếu văn chương, nghệ thuật hoặc làm nghề chuyên môn được nể trọng; nam lấy được vợ đẹp, hiền, giỏi giang, nữ lấy được chồng có địa vị, học vấn. Hai người hợp nhau về sở thích tinh thần: đọc sách, âm nhạc, chuyện trò. Thường quen nhau qua môi trường học tập, công việc trí óc. Gia đình êm, có nề nếp.

**Cần lưu ý:** Cả hai đều tinh tế, dễ để bụng những lời vô tâm; nên giữ thói quen nói chuyện thẳng thắn mà nhẹ nhàng. Có Hóa Khoa thì càng đẹp; gặp Hóa Kỵ đồng cung thì dễ hiểu lầm vì lời nói, thư từ, nên rõ ràng trong trao đổi.
