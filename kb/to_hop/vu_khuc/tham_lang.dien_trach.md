---
key: to_hop.vu_khuc_tham_lang.dien_trach
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.27 (Vũ Khúc, Tham Lang ở Tài Bạch hoặc Điền Trạch hoạnh phát); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: dien_trach
when:
  all:
  - palace_has: vu_khuc
  - any:
    - palace_has: tham_lang
    - doi_cung_has_any: [tham_lang]
  - not:
      palace_has_any: [kinh_duong, da_la, dia_khong, dia_kiep]
tests:
- {expect: true, at: mui, stars: {mui: ['vu_khuc:M', 'tham_lang:M']}}
- {expect: false, at: mui, stars: {mui: ['vu_khuc:M', 'tham_lang:M', da_la]}, note: có Đà La đồng cung}
- {expect: false, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M']}, note: không có Tham Lang}
---
**Tính chất:** Vũ Khúc gặp Tham Lang (đồng cung Sửu, Mùi hoặc xung chiếu Thìn, Tuất) ở Điền Trạch, sách xếp chung với Tài Bạch là thế hoạnh phát. Ở đây cái phát lộ ra qua nhà đất, tài sản tích lũy, không bị Kình Dương, Đà La, Địa Không, Địa Kiếp phá thì giữ được.

**Biểu hiện:** Tài sản nhà đất thường đến theo đợt: có giai đoạn mua được, xây được nhà nhờ một khoản tiền lớn bất ngờ, hoặc mảnh đất có sẵn tăng giá mạnh. Nhà cửa ban đầu có thể khiêm tốn, về sau mới rộng rãi. Hay có nhiều hơn một nơi ở hoặc tài sản cho thuê.

**Cần lưu ý:** Thời điểm thuận thì dễ hăng, nên xem kỹ giấy tờ pháp lý, quy hoạch trước khi giao dịch, tránh vay quá sức để mua thêm. Gặp Hỏa Tinh, Linh Tinh thì được mất đều gấp, nên giữ phần dự phòng; gặp Hóa Kỵ, Tuần, Triệt thì có lúc vướng thủ tục, cần kiên nhẫn.
