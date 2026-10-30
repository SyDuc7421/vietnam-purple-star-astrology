---
key: to_hop.thai_duong_loc_quyen.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.25 (lời Hi Di: Thái Dương miếu vượng hội Hóa Lộc, Hóa Quyền là quý cách), tr.66 (bài ca Thái Dương nam mệnh: Thái Dương ở Mệnh kiêm Quyền Lộc thì phúc dày); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thai_duong
  - brightness_in: {star: thai_duong, levels: [M, V]}
  - tam_phuong_has_all: [hoa_loc, hoa_quyen]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thai_duong:M', hoa_quyen], tuat: [hoa_loc]}}
- {expect: false, at: ngo, stars: {ngo: ['thai_duong:M', hoa_quyen]}, note: thiếu Hóa Lộc}
- {expect: false, at: tuat, stars: {tuat: ['thai_duong:H', hoa_loc], dan: [hoa_quyen]}, note: Thái Dương hãm}
---
**Tính chất:** Thái Dương miếu vượng ở Mệnh vốn là quý khí: sáng, rộng lượng, có cả văn lẫn võ. Hóa Lộc (lợi lộc, nguồn lực) và Hóa Quyền (thẩm quyền, khả năng quyết) cùng hội về thì sách gọi là quý cách: ánh sáng có thêm của cải và quyền hành để thành việc lớn, không chỉ dừng ở tiếng tốt.

**Biểu hiện:** Người có khả năng đứng đầu, được giao quyền sớm và biết dùng nguồn lực để làm việc chung. Tiền và vị trí thường đi cùng nhau: lên chức thì thu nhập tăng, có tiếng thì có người góp vốn, góp sức. Tính khí quả quyết, có tầm nhìn, thích xây dựng hơn giữ nguyên. Được người dưới nể và tin theo.

**Cần lưu ý:** Quyền và lộc đến dễ thì dễ tự tin quá mức; nên giữ người góp ý thẳng bên cạnh và minh bạch khi dùng tiền chung. Đừng ôm hết việc, giao bớt để giữ sức. Có Hóa Khoa, Thiên Khôi, Văn Xương, Tả Phù, Hữu Bật thì càng toàn vẹn; gặp Hóa Kỵ, Địa Không, Địa Kiếp thì thành quả dễ bị chia sẻ, tranh giành, nên rõ ràng giấy tờ, quyền lợi.
