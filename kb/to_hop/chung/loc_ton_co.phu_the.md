---
key: to_hop.chung_loc_ton_co.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.83 (Lộc Tồn ở Phu Thê: hợp người ít tuổi và kết hôn muộn; bị Kình Đà, Linh Hỏa hay Tuần Triệt: cô độc); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: phu_the
when:
  all:
  - {palace_has: loc_ton}
  - any:
    - palace_has_any: [hoa_tinh, linh_tinh]
    - {tuan_triet: any}
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["loc_ton", "hoa_tinh"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["loc_ton"]}}
---
**Tính chất:** Sách cho Lộc Tồn ở Phu Thê là hợp kết hôn muộn và hợp người ít tuổi hơn, và bị sát tinh hay Tuần Triệt thì cô độc. Kình Dương, Đà La luôn kề hai bên Lộc Tồn trên mọi lá số nên không tính; ở đây xét Hỏa Tinh, Linh Tinh đồng cung hoặc Tuần, Triệt.

**Biểu hiện:** Có thể ở một mình lâu trước khi lập gia đình, hoặc đã có đôi vẫn hay thấy một mình lo liệu. Bạn đời có thể kín tiếng, ít bày tỏ, hoặc hai người ít thời gian bên nhau vì việc làm ăn.

**Cần lưu ý:** Nên tạo những khoảng thời gian chung đều đặn và nói ra khi thấy cô đơn. Giữ các mối quan hệ bạn bè và gia đình để không dồn hết vào một người.
