---
key: to_hop.thien_co_thai_am_ham.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.78 (Thiên Cơ cùng Thái Âm ở Quan Lộc: danh tiếng tới nơi xa; Thiên Cơ ở hãm địa dễ mất chức), tr.79 (Thái Âm hãm địa khó hiển đạt; cùng Thiên Cơ tiến thân trong lúc xáo động); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes: ['tr.78: Thiên Cơ hãm thì thoái quan thất chức', 'tr.79: Thái Âm hãm là người kiêu căng phá ngang, khó hiển đạt']
scope: quan_loc
when:
  all:
  - palace_has_all: [thien_co, thai_am]
  - brightness_in:
      star: thai_am
      levels: [H]
tests:
- {"expect": true, "at": "dan", "stars": {"dan": ["thien_co:H", "thai_am:H"]}}
- {"expect": false, "at": "than", "stars": {"than": ["thien_co:V", "thai_am:V"]}, "note": "hai sao sáng"}
---
**Tính chất:** Cặp này ở Dần thì cả hai sao đều hãm. Sách khen cặp này về danh tiếng và tiến thân lúc xáo động, nhưng cũng dặn Thiên Cơ, Thái Âm hãm ở Quan Lộc thì đường công danh không vững. Ở đây nghiêng về lời dặn đó, còn phần khen chỉ giữ ở mức có cơ hội khi có biến động.

**Biểu hiện:** Chỗ làm và vị trí có thể đổi nhiều lần, có giai đoạn phải làm lại hoặc rời việc trước khi kịp có kết quả. Cơ hội thường mở ra khi tổ chức đang xáo trộn, nhưng khó giữ lâu. Có thể thấy mình đủ khả năng mà chưa được công nhận, từ đó dễ tự ái với cấp trên.

**Cần lưu ý:** Nên chọn một chuyên môn để đi đường dài và ghi lại kết quả mỗi nơi đã làm. Có bất đồng với cấp trên thì nói theo việc, tránh để cái tôi quyết định chuyện ở hay đi.
