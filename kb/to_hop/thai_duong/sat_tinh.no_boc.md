---
key: to_hop.thai_duong_sat_tinh.no_boc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.87 (Thái Dương ở Nô Bộc gặp Kình Đà, Linh Hỏa, Kiếp Không thì hay bị phản); phần còn lại theo thông lệ']
scope: no_boc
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
- {"expect": true, "at": "ti", "stars": {"ti": ["thai_duong:M", "dia_kiep"]}}
- {"expect": false, "at": "ti", "stars": {"ti": ["thai_duong:M"]}}
---
**Tính chất:** Thái Dương cho đi nhiều, lại gặp sát tinh nên sách cho là hay bị phản: người nhận ơn không phải ai cũng giữ nghĩa. Thái Dương càng hãm thì mức này càng rõ.

**Biểu hiện:** Người mình nâng đỡ có thể quay sang cạnh tranh, kể chuyện nội bộ ra ngoài, hoặc rời đi đúng lúc mình cần nhất. Bạn bè đông lúc thuận, thưa lúc khó. Việc đứng ra lo cho cả nhóm dễ bị xem là chuyện đương nhiên.

**Cần lưu ý:** Nên giúp có giới hạn, tách việc nghĩa khỏi việc tiền, và có giấy tờ khi góp vốn hay giao quyền. Chọn ít người tin hẳn sau khi đã cùng qua việc khó, thay vì tin theo độ nhiệt tình lúc đầu.
