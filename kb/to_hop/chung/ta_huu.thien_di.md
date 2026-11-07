---
key: to_hop.chung_ta_huu.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.78 (Tả Phù, Hữu Bật ở Thiên Di: phải hoạt động mới gặp quý nhân; phú nôm: Phụ Bật được quý nhân yêu vì); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has_any: [ta_phu, huu_bat]
  - not:
      palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["ta_phu"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["ta_phu", "da_la"]}}
---
**Tính chất:** Sách cho Tả Phù, Hữu Bật ở Thiên Di là ra ngoài gặp quý nhân, nhưng phải hoạt động luôn, không nên ngồi yên. Phú nôm thêm: được người có vị trí yêu mến.

**Biểu hiện:** Hay được giới thiệu việc, có người đỡ ở nơi mới, có đồng nghiệp sẵn lòng giúp. Càng đi nhiều, tham gia nhiều nhóm thì càng có cơ hội.

**Cần lưu ý:** Người giúp cần được đáp lại đúng lúc; nên giữ liên lạc cả khi chưa cần gì. Nên có năng lực riêng để không chỉ dựa vào giới thiệu.
