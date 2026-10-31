---
key: to_hop.thai_am_thai_duong_xuong_khuc.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.156 (Âm Dương hội Xương Khúc thì ra đời vinh hiển), tr.41 (Văn Xương gặp Thái Âm, Thái Dương thi cử đỗ cao); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thai_am
  - tam_phuong_has_any: [thai_duong]
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: hoi, stars: {hoi: ['thai_am:M', van_xuong], mao: ['thai_duong:V', van_khuc]}}
- {expect: true, at: suu, stars: {suu: ['thai_am:V', 'thai_duong:H', van_xuong, van_khuc]}}
- {expect: false, at: hoi, stars: {hoi: ['thai_am:M', van_xuong], mao: ['thai_duong:V']}, note: thiếu Văn Khúc}
---
**Tính chất:** Thái Âm thủ Mệnh có Thái Dương cùng cung hoặc hội chiếu, lại gặp đủ Văn Xương, Văn Khúc: sách gọi là Âm Dương hội Xương Khúc, chủ ra đời được vinh hiển, và nói Văn Xương gặp Nhật Nguyệt thì thi cử đỗ cao. Hai sao sáng cho danh tiếng, hai văn tinh cho học vấn, giấy tờ, lời văn. Nhật Nguyệt càng sáng thì cách càng đẹp; một sao hãm thì vẫn có học, chỉ là danh đến chậm hơn.

**Biểu hiện:** Học hành thuận, có bằng cấp, chứng chỉ, hợp thi cử và công việc dựa vào chữ nghĩa: giáo dục, viết lách, pháp chế, hành chính, truyền thông. Ăn nói có duyên, biết trình bày, dễ được người trên để ý và nâng đỡ. Tính cách cân bằng giữa mềm mỏng (Thái Âm) và chủ động (Thái Dương).

**Cần lưu ý:** Nên đầu tư học tập, bằng cấp và kỹ năng viết, nói vì đây là thế mạnh rõ nhất. Có Hóa Khoa thì danh càng rõ; gặp Hóa Kỵ, Kình Dương, Đà La thì dễ trục trặc thi cử, giấy tờ, nên kiểm tra kỹ hồ sơ và chuẩn bị chu đáo.
