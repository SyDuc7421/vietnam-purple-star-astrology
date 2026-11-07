---
key: to_hop.thai_duong_thai_am.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (Thái Dương cùng Thái Âm ở Phụ Mẫu không bị Kình Đà: cha mẹ đều tốt), tr.86 (Thái Âm cùng Thái Dương không bị Tứ Sát: cha mẹ đều tốt); phần còn lại theo thông lệ']
scope: phu_mau
when:
  all:
  - palace_has_all: [thai_duong, thai_am]
  - not:
      palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
tests:
- {"expect": true, "at": "suu", "stars": {"suu": ["thai_duong", "thai_am"]}}
- {"expect": false, "at": "suu", "stars": {"suu": ["thai_duong", "thai_am", "da_la"]}}
---
**Tính chất:** Sách cho hai sao chủ về cha và mẹ cùng ở Phụ Mẫu, không bị Tứ Sát, là cha mẹ đều vẹn toàn (dòng Thái Dương chỉ nói Kình Dương, Đà La; dòng Thái Âm nói Tứ Sát). Đây là thế cân bằng giữa vai cha và vai mẹ.

**Biểu hiện:** Cả cha lẫn mẹ đều góp phần nuôi dạy, mỗi người một kiểu: cha lo việc ngoài và định hướng, mẹ lo trong nhà và tình cảm. Lớn lên vẫn giữ được liên hệ với cả hai.

**Cần lưu ý:** Nên dành thời gian cho cả hai, tránh chỉ thân với một người. Khi cha mẹ có tuổi, để ý mắt và sức khỏe của cha mẹ và nhắc đi khám định kỳ.
