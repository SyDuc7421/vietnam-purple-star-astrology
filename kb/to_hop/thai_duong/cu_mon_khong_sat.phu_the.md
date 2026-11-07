---
key: to_hop.thai_duong_cu_mon_khong_sat.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Cự Môn cùng Thái Dương ở Phu Thê không bị Tứ Sát xung phá: sống với nhau tới già; Thái Dương cùng Cự Môn thêm sát tinh: có khắc); phần còn lại theo thông lệ']
book_notes: ['tr.82: Cự Môn gặp Kình Đà, Linh Hỏa, Không Kiếp phải qua nhiều đời vợ; Cự Môn cư thê đa bất mãn']
scope: phu_the
when:
  all:
  - palace_has_all: [thai_duong, cu_mon]
  - not:
      tam_phuong_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
tests:
- {"expect": true, "at": "dan", "stars": {"dan": ["thai_duong:V", "cu_mon:V"]}}
- {"expect": false, "at": "dan", "stars": {"dan": ["thai_duong:V", "cu_mon:V", "kinh_duong"]}}
- {"expect": false, "at": "dan", "stars": {"dan": ["thai_duong:V", "cu_mon:V"], "ngo": ["hoa_tinh"]}, "note": "Tứ Sát chiếu về"}
---
**Tính chất:** Sách cho Cự Môn cùng Thái Dương ở Phu Thê, không bị Tứ Sát, là gắn bó tới già. Sách cũng có câu Cự Môn ở cung này thường nhiều điều không hài lòng. Ở đây xét tam phương không có Tứ Sát, nên khúc mắc vẫn có nhưng nói ra được. Tại Dần hai sao đều vượng, tại Thân Thái Dương hãm nên khó nói chuyện hơn.

**Biểu hiện:** Hai người có thể tranh luận nhiều, nói thẳng với nhau, và vẫn có những điều chưa thật hài lòng. Bạn đời có thể làm nghề dùng lời nói: dạy học, kinh doanh, luật. Càng về sau càng hiểu cách nói của nhau.

**Cần lưu ý:** Khi có Tứ Sát hội về thì tranh cãi dễ nặng hơn. Nên giữ quy tắc không nói lời xúc phạm khi cãi nhau, và không kéo người ngoài vào chuyện hai người.
