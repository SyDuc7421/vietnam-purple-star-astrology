---
key: to_hop.thien_co_khoa_quyen_loc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.65 (Thiên Cơ hội Thái Âm, Thiên Lương, Thái Dương đắc địa, được thêm Khoa Quyền Lộc: chức vị lên cao); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: menh
when:
  all:
  - {palace_has: thien_co}
  - not:
      brightness_in:
        star: thien_co
        levels: [H]
  - count_at_least:
      stars: [hoa_khoa, hoa_quyen, hoa_loc]
      min: 2
      where: tam_phuong
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["thien_co:M", "hoa_khoa"], "thin": ["hoa_loc"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["thien_co:M", "hoa_khoa"]}, "note": "chỉ một Hóa"}
- {"expect": false, "at": "suu", "stars": {"suu": ["thien_co:H", "hoa_khoa"], "ti": ["hoa_loc"]}, "note": "Thiên Cơ hãm"}
---
**Tính chất:** Sách nói bộ Cơ Nguyệt Lương Nhật đã giúp người thường có của, được thêm Khoa, Quyền, Lộc thì chức vị lên cao. Sách nói câu này cho người đang có chức tước. Ở đây chỉ xét Thiên Cơ không hãm có ít nhất hai Hóa trong số đó hội về, chưa xét đủ bộ sao kia.

**Biểu hiện:** Trí tuệ của Thiên Cơ được đặt vào đúng chỗ: làm tham mưu, chiến lược, nghiên cứu, kỹ thuật mà có vị trí và thu nhập tương xứng. Ý tưởng được người khác nghe và làm theo.

**Cần lưu ý:** Thiên Cơ dễ đổi ý nên càng có vị trí càng cần nhất quán. Nên chốt hướng trước khi mở thêm việc mới và tôn trọng thời gian của người thực hiện.
