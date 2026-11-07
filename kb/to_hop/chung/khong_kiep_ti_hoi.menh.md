---
key: to_hop.chung_khong_kiep_ti_hoi.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.75 (sách dẫn thêm theo Tử Vi Việt: Không Kiếp ở Tỵ Hợi là miếu địa, hoạnh phát như sấm); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes: ['tr.75: Địa Kiếp là tối hung thần, đóng đâu hại đó; câu hoạnh phát chỉ là lời dẫn theo Tử Vi Việt']
scope: menh
when:
  all:
  - palace_has_any: [dia_khong, dia_kiep]
  - branch_in: [ti, hoi]
tests:
- {"expect": true, "at": "ti", "stars": {"ti": ["dia_kiep"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["dia_kiep"]}}
---
**Tính chất:** Sách cho Địa Không, Địa Kiếp hầu như hoàn toàn xấu, nhưng dẫn thêm theo Tử Vi Việt rằng hai sao ở Tỵ, Hợi là đắc chỗ, phát nhanh như sấm. Cái được đi kèm tính đột ngột.

**Biểu hiện:** Có thể có bước nhảy lớn và bất ngờ về tiền hoặc vị trí, từ những ý tưởng lạ hoặc ngành mới. Tư duy khác thường, không theo lối cũ. Cũng vì nhanh nên giữ lại không dễ.

**Cần lưu ý:** Sau một bước nhảy, nên chuyển một phần thành thứ bền trước khi đi bước tiếp. Đừng lấy lần thắng đó làm chuẩn cho mọi quyết định sau.
