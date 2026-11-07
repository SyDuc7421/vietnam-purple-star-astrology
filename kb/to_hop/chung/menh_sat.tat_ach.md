---
key: to_hop.chung_menh_sat.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (xem Tật Ách phải kết hợp chính diệu cung Mệnh và Tứ Sát xung phá Mệnh rồi mới đoán); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - o_cung:
      cung: menh
      when:
        count_at_least:
          stars: [kinh_duong, da_la, hoa_tinh, linh_tinh]
          min: 2
          where: tam_phuong
tests:
- {"expect": true, "at": "suu", "stars": {"suu": ["hoa_tinh"], "ngo": ["kinh_duong"], "tuat": ["linh_tinh"]}}
- {"expect": false, "at": "suu", "stars": {"suu": ["hoa_tinh"], "ngo": ["kinh_duong"]}, "note": "Mệnh chỉ gặp một sát tinh"}
- {"expect": false, "at": "suu", "stars": {"ngo": ["kinh_duong"], "tuat": ["linh_tinh"]}, "note": "Tật Ách không có sát tinh"}
---
**Tính chất:** Sách dặn không xem Tật Ách riêng: phải xem Mệnh có bị Tứ Sát xung phá không rồi mới kết hai cung. Ở đây Tật Ách có sát tinh, Mệnh cũng bị Tứ Sát hội về, nên xu hướng được cả hai cung cùng nhắc.

**Biểu hiện:** Sức khỏe dễ bị ảnh hưởng theo nhịp sống và tính khí: làm việc gắng sức, ít nghỉ, nóng vội nên dễ va chạm, căng thẳng kéo dài. Những vấn đề nhỏ dễ bị để lâu vì mình chủ quan vào sức. Vùng cơ thể xem theo sao ở Tật Ách: sách nhắc Kình Dương với đau đầu, tê mỏi tay chân; Đà La với vết thương ở đầu, mặt, miệng thời nhỏ.

**Cần lưu ý:** Nên khám định kỳ và đi khám khi có dấu hiệu, giữ giờ ngủ, chú ý an toàn khi đi lại và làm việc nặng. Bớt ôm việc trong những giai đoạn căng thẳng.
