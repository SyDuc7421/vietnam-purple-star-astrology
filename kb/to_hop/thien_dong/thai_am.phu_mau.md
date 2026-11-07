---
key: to_hop.thien_dong_thai_am.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (Thiên Đồng cùng Thái Âm ở Phụ Mẫu: cha mẹ đều tốt; bị Kình Đà, Linh Hỏa, Không Kiếp thì không vẹn); phần còn lại theo thông lệ']
scope: phu_mau
when:
  all:
  - palace_has_all: [thien_dong, thai_am]
  - brightness_in:
      star: thai_am
      levels: [M, V]
  - not:
      palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["thien_dong:V", "thai_am:V"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["thien_dong:V", "thai_am:V", "hoa_tinh"]}, "note": "có sát tinh"}
- {"expect": false, "at": "ngo", "stars": {"ngo": ["thien_dong:H", "thai_am:H"]}, "note": "Thái Âm hãm"}
---
**Tính chất:** Sách cho Thiên Đồng cùng Thái Âm ở Phụ Mẫu là cha mẹ vẹn toàn, với điều kiện không có sát tinh; cặp này ở Tý thì Thái Âm vượng. Hai sao mềm nên không khí trong nhà khá dịu.

**Biểu hiện:** Cha mẹ hiền, nhất là mẹ gần gũi, biết chăm sóc. Con lớn lên ít bị áp lực nặng và giữ được tình cảm khi trưởng thành. Việc nhà thường được bàn bạc nhẹ nhàng.

**Cần lưu ý:** Được cưng chiều có thể khiến mình chậm tự lập; nên sớm tự quyết việc của mình. Khi cha mẹ có tuổi, chủ động thăm hỏi vì cha mẹ thường ngại nói khi cần giúp.
