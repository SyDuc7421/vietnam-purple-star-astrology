---
key: to_hop.thai_am_khong_kiep.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thái Âm ở Tật Ách gặp Không Kiếp có phong tật); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has: thai_am
  - palace_has_any: [dia_khong, dia_kiep]
  - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: mao, stars: {mao: ['thai_am:H', 'dia_kiep:H'], mui: ['dia_khong:H']}}
- {expect: true, at: hoi, stars: {hoi: ['thai_am:M', 'dia_khong:D', 'dia_kiep:D']}}
- {expect: false, at: mao, stars: {mao: ['thai_am:H', 'dia_kiep:H']}, note: thiếu Địa Không}
---
**Tính chất:** Thái Âm ở Tật Ách chủ phần âm huyết, sự nuôi dưỡng và nghỉ ngơi của cơ thể. Địa Không, Địa Kiếp là hai sao làm trống, làm hụt; gặp nhau ở đây thì sách gọi là "phong tật", theo thông lệ hiểu là các chứng thuộc gió, lạnh: đau nhức, tê mỏi, thần kinh dễ bị ảnh hưởng. Thái Âm hãm thì dễ thấy hơn; miếu vượng thì thể trạng nền vẫn tốt, chỉ hay có đợt mệt mỏi khó giải thích.

**Biểu hiện:** Dễ đau nhức khớp, mỏi vai gáy, tê tay chân khi trời trở lạnh hoặc ngồi lâu; hay đau đầu, chóng mặt khi thiếu ngủ. Giấc ngủ chập chờn, tinh thần lúc hăng lúc chùng. Có lúc thấy trong người không ổn nhưng đi khám lại không rõ nguyên nhân, nên dễ lo lắng thêm.

**Cần lưu ý:** Giữ ấm khi trời lạnh, vận động đều, tránh ngồi một tư thế quá lâu; ngủ đủ giấc. Khi đau nhức, tê bì kéo dài nên đi khám để biết rõ. Có Thiên Giải, Địa Giải, Thiên Lương hội về thì nhẹ đi; thêm Hỏa Tinh, Linh Tinh thì các đợt mệt đến nhanh hơn.
