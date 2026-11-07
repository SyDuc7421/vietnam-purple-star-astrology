---
key: to_hop.chung_tu_sat_hoi.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (phú nôm: Tứ Sát đóng ở Hợi ở Tài Bạch: khi hết lại có, khi vơi lại đầy); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: tai_bach
when:
  all:
  - branch_in: [hoi]
  - palace_has_any: &id001 [kinh_duong, da_la, hoa_tinh, linh_tinh]
  - count_at_least:
      stars: *id001
      min: 2
      where: tam_phuong
tests:
- {"expect": true, "at": "hoi", "stars": {"hoi": ["hoa_tinh"], "mao": ["linh_tinh"]}}
- {"expect": false, "at": "hoi", "stars": {"hoi": ["hoa_tinh"]}, "note": "một sát tinh đơn lẻ"}
- {"expect": false, "at": "ty", "stars": {"ty": ["hoa_tinh"], "thin": ["linh_tinh"]}, "note": "không ở Hợi"}
---
**Tính chất:** Phú nôm cho Tứ Sát ở Tài Bạch tại Hợi là khi vơi lại đầy. Ở đây xét có sát tinh trong cung và ít nhất hai sát tinh hội về, vì sao đơn lẻ ở hãm địa thì sách nói nặng hơn (tr.81). Câu phú cho sát tinh làm tiền lên xuống chứ không hẳn làm mất hết. Sách không nêu lý do chọn cung Hợi.

**Biểu hiện:** Dòng tiền thất thường: có lúc gần cạn rồi lại có khoản về. Áp lực tiền bạc khiến đôi khi làm việc rất mạnh, và thường xoay xở được.

**Cần lưu ý:** Vì hay xoay được nên dễ chủ quan. Nên giữ phần dự phòng trong tháng dư để giảm căng thẳng trong tháng thiếu.
