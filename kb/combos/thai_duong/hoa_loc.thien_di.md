---
key: combo.thai_duong_hoa_loc.thien_di
version: 4
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.49 (phú về Hóa Lộc: Thiên Di ở Tý Ngọ có Thái Dương Hóa Lộc chiếu về Mệnh thì văn chương nổi tiếng khắp nơi), tr.25 (Thái Dương ở Thiên Di hay rời quê đi xa làm ăn); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - branch_in: [ty, ngo]
  - palace_has: thai_duong
  - transforms: {transformation: hoa_loc, star: thai_duong}
tests:
- {expect: true, at: ngo, stars: {ngo: ['thai_duong:M', 'hoa_loc@thai_duong']}}
- {expect: true, at: ty, stars: {ty: ['thai_duong:H', 'hoa_loc@thai_duong']}}
- {expect: false, at: thin, stars: {thin: ['thai_duong:V', 'hoa_loc@thai_duong']}, note: không ở Tý, Ngọ}
- {expect: false, at: ngo, stars: {ngo: ['thai_duong:M'], tuat: [hoa_loc]}, note: Hóa Lộc không đồng cung}
---
**Tính chất:** Thái Dương ở Thiên Di đã chủ người hướng ra ngoài, rời quê lập nghiệp. Ở Tý hoặc Ngọ mà Thái Dương hóa Lộc thì sách dẫn câu phú ví với bậc thầy văn chương: tiếng tăm vang xa, nhất là về chữ nghĩa, học thuật. Ánh sáng chiếu thẳng về Mệnh nên cái danh ở ngoài trở thành vốn của bản thân. Ở Ngọ sáng rực; ở Tý Thái Dương hãm nên danh đến muộn hơn, phải đi xa mới thấy.

**Biểu hiện:** Ra ngoài được người lạ quý, dễ có chỗ đứng ở nơi mới, môi trường quốc tế, đô thị lớn. Hợp với việc gắn với tri thức và truyền đạt: giảng dạy, nghiên cứu, viết, xuất bản, ngoại giao, đại diện thương hiệu. Lợi lộc đến qua các chuyến đi, hội thảo, đối tác ở xa; càng giao lưu rộng thì nguồn thu càng mở.

**Cần lưu ý:** Nên chủ động tìm cơ hội ngoài nơi mình lớn lên và đầu tư vào ngoại ngữ, khả năng trình bày. Đi nhiều thì dễ hao sức, xa gia đình: giữ nhịp nghỉ ngơi và liên lạc với người thân. Có Hóa Khoa, Văn Xương, Văn Khúc hội về thì danh càng rõ; gặp Địa Không, Địa Kiếp, Hóa Kỵ thì lợi ở ngoài khó giữ, nên quản lý chi tiêu khi đi xa.
