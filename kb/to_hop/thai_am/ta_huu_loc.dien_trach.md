---
key: to_hop.thai_am_ta_huu_loc.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.89 (Thái Âm ở Điền Trạch cùng Tả Hữu, Quyền Lộc hay Lộc Tồn thì nhiều ruộng vườn), tr.31 (Thái Âm làm chủ Điền Trạch thì hóa thành giàu); phần còn lại theo thông lệ']
scope: dien_trach
when:
  all:
  - palace_has: thai_am
  - palace_has_any: [ta_phu, huu_bat]
  - tam_phuong_has_all: [ta_phu, huu_bat]
  - tam_phuong_has_any: [loc_ton, hoa_loc, hoa_quyen]
tests:
- {expect: true, at: tuat, stars: {tuat: ['thai_am:M', ta_phu], thin: [huu_bat, 'hoa_quyen:B']}}
- {expect: false, at: tuat, stars: {tuat: ['thai_am:M', ta_phu], thin: [huu_bat]}, note: thiếu Lộc Tồn, Hóa Lộc, Hóa Quyền}
---
**Tính chất:** Sách coi Điền Trạch là cung hợp nhất của Thái Âm: sao Thủy tụ lại thành của, nhất là nhà đất. Tả Phù, Hữu Bật thêm người giúp, Hóa Quyền, Hóa Lộc hay Lộc Tồn thêm lộc và quyền làm chủ; sách nói hội như vậy thì nhiều nhà cửa, ruộng vườn. Thái Âm miếu vượng thì tài sản lớn, khang trang; Thái Âm hãm thì có nhưng phải gây dựng lâu.

**Biểu hiện:** Có duyên với nhà đất: mua được chỗ ở ổn định tương đối sớm, có thể có thêm bất động sản để cho thuê hoặc để dành. Được gia đình, họ hàng hỗ trợ khi mua, sửa nhà; hoặc có phần trong tài sản chung của gia đình. Nhà ở thường rộng rãi, ấm cúng, chăm chút. Hợp các công việc liên quan đến nhà đất, nội thất, quản lý tài sản.

**Cần lưu ý:** Khi giao dịch nhà đất nên xem kỹ giấy tờ pháp lý, phân rõ quyền sở hữu khi đứng tên chung với người thân. Gặp thêm Kình Dương, Đà La, Địa Không, Địa Kiếp thì dễ tranh chấp hay phải sửa chữa tốn kém, nên dự trù chi phí.
