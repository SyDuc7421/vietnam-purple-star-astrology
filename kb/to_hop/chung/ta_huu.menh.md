---
key: to_hop.chung_ta_huu.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.72 (Tả Phù: giáng phúc, đôn hậu, thông kim cổ), tr.73 (Hữu Bật: có cơ mưu, thông minh; không bị Hỏa Kỵ, Dương Đà xung phá thì tiền tài danh vọng dễ tìm); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has_any: [ta_phu, huu_bat]
  - not:
      tam_phuong_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep, hoa_ky]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["huu_bat"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["huu_bat", "kinh_duong"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["huu_bat"], "thin": ["dia_kiep"]}, "note": "sát tinh hội về"}
---
**Tính chất:** Sách cho Tả Phù, Hữu Bật ở Mệnh là người đôn hậu, thông minh, có cơ mưu; không bị Hỏa, Kỵ, Kình, Đà hội về thì tiền tài và danh vọng dễ tìm (ở đây xét cả tam phương, thêm Địa Không, Địa Kiếp theo dòng Hữu Bật). Hai sao này giỏi phò tá, nên cái mạnh là biết làm việc cùng người khác.

**Biểu hiện:** Được bạn bè, đồng nghiệp sẵn lòng giúp và cũng hay giúp lại. Hợp vai phó, trợ lý cấp cao, người điều phối, người nối các bên. Mệnh không có chính tinh mà có sao này thì càng dựa nhiều vào môi trường và người xung quanh.

**Cần lưu ý:** Nên có quan điểm riêng để không chỉ làm theo người đứng đầu. Chọn người mình phò tá thật kỹ vì sự nghiệp dễ gắn theo họ.
