---
key: to_hop.that_sat_cat_tinh.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.70 (Thất Sát ở Dần Thân Tý Ngọ hội Khôi Việt, Tả Hữu, Văn Xương: danh cao lộc hậu); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - {palace_has: that_sat}
  - branch_in: [dan, than, ty, ngo]
  - count_at_least:
      stars: [van_xuong, ta_phu, huu_bat, thien_khoi, thien_viet]
      min: 2
      where: tam_phuong
tests:
- {"expect": true, "at": "ngo", "stars": {"ngo": ["that_sat:M", "ta_phu"], "dan": ["van_xuong"]}}
- {"expect": false, "at": "ngo", "stars": {"ngo": ["that_sat:M", "ta_phu"]}}
---
**Tính chất:** Sách cho Thất Sát ở Dần, Thân, Tý, Ngọ hội Thiên Khôi, Thiên Việt, Tả Phù, Hữu Bật, Văn Xương là danh cao. Ở đây xét có ít nhất hai sao trong số đó hội về: cái dữ của Thất Sát có người giúp và có khuôn phép. Sách thêm: có Khoa, Lộc thì lộc càng hậu.

**Biểu hiện:** Quyết đoán, chịu áp lực và được người khác theo. Có thể đứng đầu một nhóm khó, dẫn dắt trong giai đoạn khủng hoảng. Có học thức hoặc người cố vấn nên không chỉ dựa vào sức.

**Cần lưu ý:** Thất Sát dễ làm mất lòng người vì nhanh và thẳng; nên nghe người giúp trước khi quyết. Giữ sức khỏe sau những giai đoạn làm việc căng.
