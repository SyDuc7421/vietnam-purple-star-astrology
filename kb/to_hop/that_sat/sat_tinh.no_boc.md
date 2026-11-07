---
key: to_hop.that_sat_sat_tinh.no_boc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.87 (Thất Sát ở Nô Bộc gặp Kình Đà, Linh Hỏa, Kiếp Không: phải hết sức cẩn thận về người ăn người làm); phần còn lại theo thông lệ']
scope: no_boc
when:
  all:
  - {palace_has: that_sat}
  - any:
    - palace_has_any: &id001 [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
    - count_at_least:
        stars: *id001
        min: 2
        where: tam_phuong
tests:
- {"expect": true, "at": "thin", "stars": {"thin": ["that_sat:H", "kinh_duong"]}}
- {"expect": false, "at": "thin", "stars": {"thin": ["that_sat:H"]}}
---
**Tính chất:** Thất Sát ở Nô Bộc vốn là người dưới khó trị; thêm sát tinh thì sách dặn phải hết sức cẩn thận. Sức mạnh của người quanh mình dễ quay thành đối đầu hoặc mất mát tài sản.

**Biểu hiện:** Có thể gặp người không phục, lấn lướt, hoặc lợi dụng chỗ sơ hở để lấy tiền, lấy đồ, lấy khách. Xung đột với cấp dưới, thợ thuê, bạn làm ăn dễ căng và kéo dài.

**Cần lưu ý:** Nên kiểm tra lý lịch khi tuyển người giữ tiền hay giữ chìa khóa, có camera và sổ sách rõ ràng ở nơi kinh doanh, không phô trương tài sản. Có mâu thuẫn thì xử lý theo hợp đồng, tránh đối đầu tay đôi.
