---
key: to_hop.chung_ta_huu_sat.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.78 (Tả Phù gặp Kình Đà, Linh Hỏa ở Thiên Di: dễ tai tiếng, thị phi; Hữu Bật gặp Kình Đà, Linh Hỏa: ra ngoài hay tranh cạnh xung đột); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has_any: [ta_phu, huu_bat]
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["huu_bat", "linh_tinh"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["huu_bat"]}}
---
**Tính chất:** Tả Phù, Hữu Bật ở Thiên Di vốn có người giúp, nhưng gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì sách cho là dễ thị phi và xung đột. Người chung quanh có đó nhưng cũng là nơi phát sinh chuyện.

**Biểu hiện:** Có thể bị kéo vào tranh chấp giữa các nhóm khi làm việc ở nơi khác. Người giới thiệu mình gặp chuyện thì mình bị ảnh hưởng theo. Dễ cãi nhau về quyền lợi.

**Cần lưu ý:** Nên đứng ngoài các phe phái ở nơi mới đến. Có bất đồng thì giải quyết bằng văn bản, tránh đối đầu trực tiếp.
