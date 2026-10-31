---
key: to_hop.thien_co_xuong_khuc.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.23 (Thiên Cơ hội Thiên Lương, Tả Hữu, Xương Khúc làm quan văn thì thanh liêm), tr.157 (Mệnh Xương Khúc, Lộc, Cơ thanh tú khéo léo), tr.160 (Cơ Lương gặp Xương Khúc thì nhanh nhạy), tr.67 và tr.148 (Cơ Nguyệt ở Dần gặp Xương Khúc vẫn kém); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: menh
when:
  all:
  - palace_has: thien_co
  - not: {branch_in: [dan]}
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: ty, stars: {ty: ['thien_co:M', van_xuong], than: [van_khuc]}}
- {expect: false, at: ty, stars: {ty: ['thien_co:M', van_xuong]}, note: thiếu Văn Khúc}
- {expect: false, at: dan, stars: {dan: ['thien_co:H', thai_am, van_xuong, van_khuc]}, note: Cơ Nguyệt ở Dần sách cho là kém dù có Xương Khúc}
---
**Tính chất:** Thiên Cơ là trí, Văn Xương, Văn Khúc là chữ nghĩa, học vấn. Sách nhiều chỗ khen tổ hợp này: hội Xương Khúc làm việc văn thì thanh liêm; Mệnh có Xương Khúc với Thiên Cơ là người thanh tú, khéo; Cơ Lương gặp Xương Khúc thì nhanh nhạy, tài mới trọn. Thiên Cơ miếu vượng (Tý, Ngọ, Mão, Dậu, Thân) thì đẹp nhất. Riêng ở Dần cùng Thái Âm sách lại cho là kém, nên không xét ở đây.

**Biểu hiện:** Đầu óc nhanh mà có hệ thống; học tốt, viết và nói mạch lạc. Dễ nổi lên trong việc giấy tờ, phân tích, soạn thảo, lập kế hoạch, giảng dạy, công nghệ. Phong thái nhã nhặn, khéo tay, có gu thẩm mỹ. Hợp vai cố vấn, tham mưu hơn là người đứng mũi va chạm.

**Cần lưu ý:** Dễ ôm nhiều môn học, nhiều dự án; nên chọn một chuyên môn để đào sâu. Văn Xương hoặc Văn Khúc hãm, hay gặp Hóa Kỵ thì nên cẩn thận sai sót giấy tờ, chữ ký. Gặp Kình Dương, Đà La, Địa Không, Địa Kiếp thì tài văn dễ bị phân tán, nên giữ nhịp học hành đều.
