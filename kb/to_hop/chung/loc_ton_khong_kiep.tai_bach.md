---
key: to_hop.chung_loc_ton_khong_kiep.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (Lộc Tồn ở Tài Bạch: tiền đến tự nhiên; gặp Kình Đà, Không Kiếp: làm gì cũng khó lúc đầu rồi sau mới có tiền); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - {palace_has: loc_ton}
  - palace_has_any: [dia_khong, dia_kiep]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["loc_ton", "dia_kiep"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["loc_ton"]}}
---
**Tính chất:** Lộc Tồn ở Tài Bạch vốn có tiền đến khá tự nhiên; gặp Địa Không, Địa Kiếp thì sách cho là khó lúc đầu rồi sau mới có. Kình Dương, Đà La luôn kề hai bên Lộc Tồn nên không tính riêng.

**Biểu hiện:** Những việc đầu tiên hay gặp trở ngại, mất tiền học phí hoặc lỡ dịp. Sau khi đã qua vài lần vấp thì bắt đầu giữ được và thu đều.

**Cần lưu ý:** Nên bắt đầu nhỏ, không dồn vốn cho lần thử đầu. Xem các lần hụt đầu như chi phí học và ghi lại bài học để không lặp lại.
