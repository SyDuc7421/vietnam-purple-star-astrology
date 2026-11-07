---
key: to_hop.thai_duong_sat_tinh.phuc_duc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.84 (Thái Dương ở Phúc Đức gặp Kình Đà, Linh Hỏa, Không Kiếp: đời gặp chướng ngại); phần còn lại theo thông lệ']
scope: phuc_duc
when:
  all:
  - {palace_has: thai_duong}
  - any:
    - palace_has_any: &id001 [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
    - count_at_least:
        stars: *id001
        min: 2
        where: tam_phuong
tests:
- {"expect": true, "at": "ti", "stars": {"ti": ["thai_duong", "dia_khong"]}}
- {"expect": false, "at": "ti", "stars": {"ti": ["thai_duong"]}}
---
**Tính chất:** Sách cho Thái Dương vốn là trong họa có phúc, nhưng gặp sát tinh thì đời hay gặp chướng ngại. Sức đi tới vẫn còn, chỉ là đường hay bị cản.

**Biểu hiện:** Kế hoạch tốt mà hay vướng vào lúc gần xong; cố gắng nhiều mà tinh thần ít khi được nghỉ. Dễ ôm trách nhiệm của cả nhà và thấy mình phải gồng.

**Cần lưu ý:** Nên chia việc thành từng chặng, dự trù thời gian trễ. Đặt lịch nghỉ thật sự và tập nhận sự giúp đỡ, đừng xem mọi trở ngại là lỗi của mình.
