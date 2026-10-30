---
key: to_hop.pha_quan_tu_sat.thien_di
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.77 (Phá Quân ở Thiên Di bị Dương Đà, Linh Hỏa xung thì bôn tẩu); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: ti, stars: {ti: ['pha_quan:H', 'vu_khuc:B', da_la], hoi: [linh_tinh]}}
- {expect: false, at: ti, stars: {ti: ['pha_quan:H', 'vu_khuc:B', da_la]}, note: chỉ một sát tinh}
---
**Tính chất:** Phá Quân ở Thiên Di vốn chủ ra ngoài vất vả, lúc khá lúc kém. Thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh xung phá, sách cho là bôn tẩu: đi nhiều, chạy nhiều mà khó yên chân. Phá Quân hãm thì nặng hơn; miếu vượng cũng chưa yên, sách vẫn cho là lúc khá lúc kém ở ngoài.

**Biểu hiện:** Công việc gắn với di chuyển: công tác xa, chạy thị trường, làm theo công trình, đổi thành phố nhiều lần. Ở môi trường lạ dễ va chạm với người địa phương, đối tác, dễ gặp kẻ chơi xấu hoặc bị lôi vào chuyện thị phi. Đi đường hay gặp trục trặc: lỡ chuyến, hỏng xe, mất đồ, va quệt. Bên ngoài phải tự xoay xở, ít được người nâng đỡ.

**Cần lưu ý:** Nên tính trước đường đi, giấy tờ, chỗ ở khi đi xa; giữ bình tĩnh khi va chạm với người lạ. Để ý an toàn giao thông, không vội vàng khi lái xe. Có Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt, Lộc Tồn hội về thì ra ngoài tháo vát, có quý nhân; gặp thêm Địa Không, Địa Kiếp thì càng nên thận trọng.
