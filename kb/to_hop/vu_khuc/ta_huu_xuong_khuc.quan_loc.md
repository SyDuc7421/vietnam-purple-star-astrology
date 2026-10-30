---
key: to_hop.vu_khuc_ta_huu_xuong_khuc.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Vũ Khúc nhập miếu ở Quan Lộc có Tả Hữu, Xương Khúc, ngành võ dễ làm lớn; đủ cả bốn sao trong tam phương không xảy ra trên lá số thật nên lấy một sao mỗi cặp); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: vu_khuc
  - brightness_in: {star: vu_khuc, levels: [M, V]}
  - palace_has_any: [ta_phu, huu_bat, van_xuong, van_khuc]
  - tam_phuong_has_any: [ta_phu, huu_bat]
  - tam_phuong_has_any: [van_xuong, van_khuc]
tests:
- {expect: true, at: tuat, stars: {tuat: ['vu_khuc:M', ta_phu], ngo: [van_khuc]}}
- {expect: false, at: tuat, stars: {tuat: ['vu_khuc:M', ta_phu], thin: [huu_bat]}, note: thiếu Văn Xương, Văn Khúc}
- {expect: false, at: dau, stars: {dau: ['vu_khuc:D', 'that_sat:H', ta_phu, van_xuong]}, note: Vũ Khúc chỉ đắc}
---
**Tính chất:** Vũ Khúc miếu vượng ở Quan Lộc đã mạnh về điều hành, kỷ luật. Có Tả Phù hoặc Hữu Bật (người trợ giúp) cùng Văn Xương hoặc Văn Khúc (học thức, giấy tờ) hội về, một trong số đó đồng cung, sách cho là ngành võ dễ làm lớn; thêm Hóa Khoa, Hóa Quyền, Hóa Lộc thì vừa có chức vừa giàu.

**Biểu hiện:** Hợp môi trường có tổ chức chặt: quân đội, công an, an ninh, kiểm toán, tài chính, quản lý vận hành. Vừa ra quyết định nhanh vừa có lập luận, văn bản chặt chẽ nên được cấp trên tin. Dưới tay có người giỏi phụ giúp, việc lớn vẫn chạy trơn tru. Thăng tiến đều, ít khi phải đổi ngành.

**Cần lưu ý:** Nhiều người giúp thì cần biết phân quyền, ghi nhận đúng công. Giữ minh bạch trong việc liên quan tiền và quyền. Gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì đường lên có lúc chững, nên kiên nhẫn chứ không vội đổi hướng.
