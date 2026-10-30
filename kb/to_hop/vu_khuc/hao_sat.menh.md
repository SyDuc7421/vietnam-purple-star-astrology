---
key: to_hop.vu_khuc_hao_sat.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.66 (Vũ Khúc thủ Mệnh gặp Hao, sát tinh xung phá thì giàu có cũng lụn bại); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: vu_khuc
  - tam_phuong_has_any: [dai_hao, tieu_hao]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: thin, stars: {thin: ['vu_khuc:M', dai_hao], tuat: [kinh_duong], ty: [dia_kiep]}}
- {expect: false, at: thin, stars: {thin: ['vu_khuc:M', dai_hao], tuat: [kinh_duong]}, note: chỉ một sát tinh}
- {expect: false, at: thin, stars: {thin: ['vu_khuc:M'], tuat: [kinh_duong], ty: [dia_kiep]}, note: thiếu Đại Hao, Tiểu Hao}
---
**Tính chất:** Vũ Khúc thủ Mệnh là người giỏi làm ra tiền. Sách nói nếu Đại Hao, Tiểu Hao cùng các sát tinh (Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp) xung phá thì dù có nhiều của cũng đi đến chỗ hao hụt. Hao làm tiền chảy ra, sát tinh làm vỡ kế hoạch.

**Biểu hiện:** Kiếm tiền giỏi nhưng giữ kém: chi tiêu mạnh tay, thích đầu tư mở rộng, dễ dồn vốn vào nhiều việc cùng lúc. Có giai đoạn khá giả rồi hụt vì một biến cố, một lần mạo hiểm hay bị người khác kéo theo. Tính nóng, quyết nhanh khiến sai lầm tài chính lặp lại nếu không rút kinh nghiệm.

**Cần lưu ý:** Nên tách riêng phần tích lũy, không đụng tới khi làm ăn. Trước các khoản đầu tư lớn, cho vay, bảo lãnh nên hỏi ý người tin cậy và xem kỹ giấy tờ. Có Lộc Tồn, Thiên Phủ, Hóa Lộc hội về thì có chỗ giữ của; có Hóa Khoa thì gặp người giúp lúc khó.
