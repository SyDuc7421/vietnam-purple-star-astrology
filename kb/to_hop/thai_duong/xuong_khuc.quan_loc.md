---
key: to_hop.thai_duong_xuong_khuc.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.25 (phú: Thái Dương cùng Văn Xương ở Quan Lộc được trọng dụng nơi cao, Văn Khúc cũng vậy), tr.159 (Quan Lộc có Thái Dương đắc địa gặp Văn Xương chức vị rất cao), tr.79 (Văn Xương nhập miếu cùng Thái Dương càng hay); điều kiện chỉ cần một trong Văn Xương, Văn Khúc đồng cung theo lời giải tr.25; phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: thai_duong
  - brightness_in: {star: thai_duong, levels: [M, V, D]}
  - palace_has_any: [van_xuong, van_khuc]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thai_duong:M', van_xuong]}}
- {expect: true, at: thin, stars: {thin: ['thai_duong:V', 'van_khuc:D']}}
- {expect: false, at: tuat, stars: {tuat: ['thai_duong:H', 'van_xuong:D']}, note: Thái Dương hãm}
- {expect: false, at: ngo, stars: {ngo: ['thai_duong:M'], dan: [van_xuong]}, note: Văn Xương không đồng cung}
---
**Tính chất:** Thái Dương là sao chủ quan lộc, sáng ở Quan Lộc đã là thế tốt. Văn Xương hoặc Văn Khúc ngồi cùng thêm phần chữ nghĩa, lý lẽ, văn bản. Sách có câu phú riêng cho thế này: được trọng dụng ở nơi cao, gần người cầm quyền. Ánh sáng của Thái Dương gặp văn tinh thì danh đi đôi với thực học.

**Biểu hiện:** Sự nghiệp đi lên nhờ năng lực trình bày, viết, lập luận: soạn chính sách, văn bản pháp lý, giảng dạy, báo chí, tư vấn, các vị trí đại diện cho tổ chức trước công chúng. Thường được cấp trên tin giao việc quan trọng, có dịp làm việc gần lãnh đạo, thi cử, sát hạch thuận. Văn Xương thiên về văn bản, quy chuẩn; Văn Khúc thiên về ăn nói, thuyết phục.

**Cần lưu ý:** Nên đầu tư vào bằng cấp, chứng chỉ và kỹ năng viết, nói vì đó là đòn bẩy chính. Danh lên nhanh thì dễ bị soi: giữ văn bản, số liệu chính xác. Có Hóa Khoa, Hóa Quyền, Thiên Khôi, Thiên Việt, Tả Phù, Hữu Bật thì càng thuận; gặp Hóa Kỵ, Kình Dương, Đà La thì có lúc lời nói, chữ ký bị bắt bẻ, nên cẩn thận giấy tờ.
