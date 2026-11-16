---
key: combo.thai_am_hoa_quyen.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.68 (Thái Âm nhập miếu hóa Quyền: thanh tú thông minh, tính ôn lương, cung kiệm, làm quan thanh hiển); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - {palace_has: thai_am}
  - brightness_in:
      star: thai_am
      levels: [M, V]
  - transforms: {transformation: hoa_quyen, star: thai_am}
tests:
- {"expect": true, "at": "hoi", "stars": {"hoi": ["thai_am:M", "hoa_quyen@thai_am"]}}
- {"expect": false, "at": "hoi", "stars": {"hoi": ["thai_am:M", "hoa_quyen@thien_co"]}}
---
**Tính chất:** Sách cho Thái Âm sáng mà chính nó hóa Quyền là người thanh tú, thông minh, ôn hòa mà có vị thế. Thái Âm vốn mềm, có Quyền thì cái mềm đó thành năng lực giữ người, giữ của.

**Biểu hiện:** Không cần lớn tiếng mà vẫn được nghe. Quản lý chu đáo, nhớ chi tiết, biết chăm người dưới. Hợp với vị trí có trách nhiệm trong giáo dục, y tế, tài chính, hành chính.

**Cần lưu ý:** Vì ôn hòa nên có thể ngại đối đầu khi cần quyết định khó. Nên nói rõ yêu cầu với cấp dưới và đừng để sự nhường nhịn bị hiểu là dễ dãi.
