---
key: to_hop.thai_duong_cu_mon_than.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (Thái Dương cùng Cự Môn ở Phụ Mẫu: sớm xa cách; Cự Môn cùng Thái Dương: bất hòa; đầu mục cung: Thái Dương hãm thì đường với cha không trọn); phần còn lại theo thông lệ']
book_notes: ['tr.86: Thái Dương hãm, cha mất sớm hoặc khắc ly; sớm hình khắc']
scope: phu_mau
when:
  all:
  - branch_in: [than]
  - palace_has_all: [thai_duong, cu_mon]
tests:
- {"expect": true, "at": "than", "stars": {"than": ["thai_duong:H", "cu_mon:M"]}}
- {"expect": false, "at": "dan", "stars": {"dan": ["thai_duong:V", "cu_mon:V"]}}
---
**Tính chất:** Cùng cặp sao này, tại Thân Thái Dương hãm còn Cự Môn miếu. Sách dặn Thái Dương hãm ở Phụ Mẫu thì đường với cha không trọn, nên sự xa cách ở đây rõ hơn so với tại Dần.

**Biểu hiện:** Cha có thể vắng mặt nhiều vì công việc hoặc hoàn cảnh, hoặc hai bên ít khi nói được với nhau. Con sớm tự lập và mang theo những điều chưa nói được. Lời trách cứ trong nhà dễ để lại dấu lâu.

**Cần lưu ý:** Nên để ý sức khỏe của cha và nhắc đi khám khi có dấu hiệu, nhất là về mắt, đầu. Nếu còn khúc mắc, có thể nói từng việc nhỏ thay vì chờ một lần giải quyết hết.
