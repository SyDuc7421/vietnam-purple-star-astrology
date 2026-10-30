---
key: to_hop.that_sat_xuong_khuc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.38 (Thất Sát hội Xương Khúc ở yếu địa tính ngang ngạnh; Xương Khúc miếu củng chiếu thì nắm quyền, phú quý); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: that_sat
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: ti, stars: {ti: ['that_sat:V', tu_vi, van_xuong], dau: [van_khuc]}}
- {expect: true, at: mao, stars: {mao: ['that_sat:H', vu_khuc, van_khuc], hoi: [van_xuong]}}
- {expect: false, at: ti, stars: {ti: ['that_sat:V', tu_vi, van_xuong]}, note: thiếu Văn Khúc}
---
**Tính chất:** Thất Sát là sao võ, Văn Xương và Văn Khúc là sao văn. Sách nói hai chiều: Xương Khúc sáng sủa củng chiếu thì Thất Sát có thêm mưu lược, chữ nghĩa, nắm được quyền quyết định và giàu sang hơn người; Thất Sát hoặc Xương Khúc ở thế yếu thì văn võ không hòa, sinh ra tính ngang ngạnh, lý sự.

**Biểu hiện:** Bên tốt: vừa dám làm vừa biết lập luận, viết được, trình bày được; hợp vai người ra quyết định, xây quy chế, chỉ huy có kế hoạch, làm luật, quản trị, quân sự có học. Bên xấu: hay cãi lý tới cùng, coi lý lẽ của mình là đúng, chữ nghĩa thành công cụ để bắt bẻ; học nhiều mà không chịu nghe ai, dễ bị coi là khó làm việc cùng.

**Cần lưu ý:** Nên dùng cái văn để giải thích, thuyết phục chứ không để thắng người. Văn bản, hợp đồng do mình soạn nên để người khác đọc lại. Thất Sát vượng (Tỵ, Hợi cùng Tử Vi) thì nghiêng về bên tốt, hãm (Mão, Dậu, Thìn, Tuất) thì dễ sa vào bên xấu; thêm Thiên Khôi, Thiên Việt, Hóa Khoa thì danh tiếng rõ hơn; thêm Kình Dương, Đà La, Hóa Kỵ thì nên để ý tính cố chấp.
