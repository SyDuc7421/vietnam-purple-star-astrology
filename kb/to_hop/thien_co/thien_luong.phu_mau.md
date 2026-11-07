---
key: to_hop.thien_co_thien_luong.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (Thiên Cơ cùng Thiên Lương ở Phụ Mẫu: tốt nếu không gặp ác sát tinh); phần còn lại theo thông lệ']
scope: phu_mau
when:
  all:
  - palace_has_all: [thien_co, thien_luong]
  - not:
      palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {"expect": true, "at": "thin", "stars": {"thin": ["thien_co", "thien_luong"]}}
- {"expect": false, "at": "thin", "stars": {"thin": ["thien_co", "thien_luong", "dia_kiep"]}}
---
**Tính chất:** Sách cho Thiên Cơ cùng Thiên Lương ở Phụ Mẫu là tốt, miễn không có ác sát tinh. Một sao cho trí, một sao cho sự che chở nên cha mẹ thường là người biết dạy.

**Biểu hiện:** Cha mẹ coi trọng học hành, hay khuyên bảo, có khi làm nghề liên quan đến dạy học, y dược hoặc tư vấn. Con học được cách suy nghĩ và cách cư xử từ nhà.

**Cần lưu ý:** Lời khuyên nhiều dễ thành áp lực; có thể nói rõ với cha mẹ khi mình muốn tự quyết. Biết ơn những lời dạy nhưng vẫn giữ lựa chọn của mình.
