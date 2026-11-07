---
key: to_hop.chung_da_la_ham.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.74 (Đà La ở hãm địa: dễ vướng thị phi khẩu thiệt, tiền mất người xa, làm gì cũng chẳng toại ý), tr.76 (phú nôm: Dương Đà xâm chiếm Mệnh viên: nói năng dễ loạn); phần còn lại theo thông lệ']
book_notes: ['tr.74: tiền mất người xa', 'tr.74: khẩu thiệt quan phi một đời, tiền mất người xa, thành cô độc']
scope: menh
when:
  all:
  - {palace_has: da_la}
  - not:
      branch_in: [thin, tuat, suu, mui]
tests:
- {"expect": true, "at": "mao", "stars": {"mao": ["da_la"]}}
- {"expect": false, "at": "thin", "stars": {"thin": ["da_la"]}}
---
**Tính chất:** Sách cho Đà La ở Mệnh, ngoài tứ mộ, là dễ vướng lời ra tiếng vào, làm gì cũng khó toại ý. Đà La làm chậm và làm vướng, nên việc nhỏ cũng hay kéo dài.

**Biểu hiện:** Dự định hay bị trì hoãn, phải sửa đi sửa lại. Có khi lời mình nói ra bị hiểu sai, hoặc có chuyện với người gần gũi. Hay mang cảm giác bị kìm.

**Cần lưu ý:** Nên chia việc lớn thành bước nhỏ để thấy tiến độ. Nói ngắn, rõ, có ghi lại, và tránh tham gia chuyện bàn tán về người khác.
