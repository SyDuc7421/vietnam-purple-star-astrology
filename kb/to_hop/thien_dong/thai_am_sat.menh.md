---
key: to_hop.thien_dong_thai_am_sat.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.28 (Thiên Đồng, Thái Âm ở cung hãm thêm sát tinh thì thiên về nghề kỹ nghệ; người dịch ghi hai chữ cuối câu không rõ nghĩa); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: [thien_dong, thai_am]
  - brightness_in: {star: thai_am, levels: [H]}
  - tam_phuong_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_dong:H', 'thai_am:H'], tuat: [hoa_tinh]}}
- {expect: false, at: ngo, stars: {ngo: ['thien_dong:H', 'thai_am:H']}, note: không có sát tinh}
- {expect: false, at: ty, stars: {ty: ['thien_dong:V', 'thai_am:M'], thin: [hoa_tinh]}, note: Thái Âm miếu ở Tý, không hãm}
---
**Tính chất:** Thiên Đồng, Thái Âm cùng ở Ngọ là cả hai sao đều yếu: phúc và lộc của chúng không được hưởng trọn. Thêm sát tinh hội về, sách cho người này thiên về nghề kỹ nghệ, sống bằng tay nghề. Câu gốc có hai chữ người dịch không chắc nghĩa, nên chỉ nên hiểu là con đường an ổn nằm ở kỹ năng chuyên môn hơn là ở danh vị hay may mắn.

**Biểu hiện:** Khéo tay, chịu tỉ mỉ, hợp việc kỹ thuật, thủ công, sửa chữa, chế tác, nấu nướng, may mặc, thiết kế. Tính cảm xúc, dễ buồn vui theo hoàn cảnh, có giai đoạn thấy đời mình không được như người. Tiền vào theo công việc từng phần, ít khi có khoản lớn bất ngờ; làm càng chuyên thì càng ổn.

**Cần lưu ý:** Đầu tư vào tay nghề, chứng chỉ nghề là cách giữ mình tốt nhất; tránh việc đầu cơ, làm ăn dựa vào may rủi. Giữ tinh thần bằng nếp sinh hoạt đều đặn, có người để chia sẻ. Có Hóa Khoa, Lộc Tồn, Văn Xương, Văn Khúc hội về thì tay nghề dễ thành danh; sát tinh càng nhiều thì càng nên đi chậm, chắc.
