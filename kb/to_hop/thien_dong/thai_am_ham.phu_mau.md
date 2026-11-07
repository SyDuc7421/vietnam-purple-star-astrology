---
key: to_hop.thien_dong_thai_am_ham.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (đầu mục Phụ Mẫu: Thái Âm hãm thì mẹ có ly khắc; dòng Thiên Đồng: cùng Thái Âm cha mẹ đều tốt, hai câu khác nhau); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes: ['tr.86: Thái Âm hãm, mẹ mất sớm hoặc ly khắc']
scope: phu_mau
when:
  all:
  - palace_has_all: [thien_dong, thai_am]
  - brightness_in:
      star: thai_am
      levels: [H]
tests:
- {"expect": true, "at": "ngo", "stars": {"ngo": ["thien_dong:H", "thai_am:H"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["thien_dong:V", "thai_am:V"]}, "note": "Thái Âm sáng"}
---
**Tính chất:** Sách có hai câu khác nhau: dòng Thiên Đồng cho cặp này ở Phụ Mẫu là cha mẹ đều tốt, còn đầu mục cung dặn Thái Âm hãm thì đường với mẹ không trọn. Cặp này ở Ngọ thì cả hai sao đều hãm, nên ở đây nghiêng về lời dặn của đầu mục.

**Biểu hiện:** Gia đình hiền hòa nhưng mẹ có thể vất vả, ở xa hoặc ít gần gũi vì hoàn cảnh; người con có khi phải sớm tự lo về tình cảm. Sự quan tâm trong nhà có đó nhưng không phải lúc nào cũng nói ra.

**Cần lưu ý:** Nên chủ động thăm hỏi mẹ và để ý sức khỏe của mẹ, nhắc đi khám khi có dấu hiệu. Những điều còn nặng lòng về mẹ có thể chia sẻ với người tin cậy.
