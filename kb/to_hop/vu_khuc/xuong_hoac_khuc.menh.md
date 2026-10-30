---
key: to_hop.vu_khuc_xuong_hoac_khuc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.27 (Vũ Khúc, Thiên Tướng gặp Xương Khúc thông minh khéo nghề), tr.42 (Văn Xương, Vũ Khúc ở Mệnh văn võ kiêm bị), tr.153 (Văn Khúc, Vũ Khúc đa học đa năng); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [van_xuong, van_khuc]
tests:
- {expect: true, at: thin, stars: {thin: ['vu_khuc:M', van_khuc]}}
- {expect: true, at: dan, stars: {dan: ['vu_khuc:V', 'thien_tuong:M', van_xuong]}}
- {expect: false, at: thin, stars: {thin: ['vu_khuc:M'], tuat: [van_xuong]}, note: Văn Xương chỉ ở đối cung}
---
**Tính chất:** Vũ Khúc là sao võ, chủ quyết đoán và thực tế; Văn Xương, Văn Khúc là sao văn, chủ học hành và chữ nghĩa. Đồng cung với một trong hai sao văn, sách cho là người văn võ kiêm toàn, học nhiều biết nhiều. Cùng Thiên Tướng (Dần, Thân) mà gặp Văn Xương, Văn Khúc thì thêm sáng dạ, khéo tay nghề.

**Biểu hiện:** Vừa làm được việc cần quyết, vừa viết lách, tính toán, trình bày được: hợp vai trò cầu nối giữa kỹ thuật và quản lý, giữa con số và con người. Hay học thêm nghề tay trái, có nhiều chứng chỉ, kỹ năng. Tính cương của Vũ Khúc được mềm đi, ăn nói có lý lẽ hơn.

**Cần lưu ý:** Biết nhiều nghề dễ sinh tản mát: nên chọn một hướng chính để đào sâu. Gặp Kình Dương, Đà La, Hỏa Tinh thì phần văn bị át, dễ nói thẳng tới mức mất lòng. Có thêm Hóa Khoa thì danh tiếng học thức rõ hơn.
