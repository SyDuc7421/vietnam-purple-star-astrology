---
key: to_hop.cu_mon_ho_tue_hinh.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.164 (phú: Cự Môn gặp Bạch Hổ, Thái Tuế, Thiên Hình là nghề thầy kiện, quan tòa); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: cu_mon
  - tam_phuong_has_all: [bach_ho, thai_tue, thien_hinh]
tests:
- {expect: true, at: ty, stars: {ty: ['cu_mon:V', thai_tue], than: [bach_ho], ngo: [thien_hinh]}}
- {expect: false, at: ty, stars: {ty: ['cu_mon:V', thai_tue], than: [bach_ho]}, note: thiếu Thiên Hình}
---
**Tính chất:** Cự Môn chủ lời nói và lý lẽ; Thái Tuế chủ ngôn từ sắc, lý luận; Bạch Hổ chủ uy, xông xáo; Thiên Hình chủ luật lệ, phép tắc. Phú cho bốn sao hội về là hợp nghề thầy kiện, quan tòa: đem tài lý lẽ dùng vào chỗ phân xử đúng sai.

**Biểu hiện:** Hợp nghề luật sư, thẩm phán, pháp chế, thanh tra, kiểm toán, điều tra, hòa giải, hoặc công việc soạn hợp đồng, xử lý khiếu nại. Tranh luận giỏi, bắt lỗi nhanh, nhớ quy định. Nơi làm việc thường được giao những vụ khó, việc cần nói thẳng. Mặt trái là dễ bị xem là khó tính, căng thẳng vì luôn ở giữa tranh chấp.

**Cần lưu ý:** Nên học bài bản về luật, quy trình để tài lý lẽ có nền vững. Giữ sự công bằng và mềm mỏng khi phân xử để tránh gây thù. Dành thời gian nghỉ ngơi ngoài công việc căng thẳng. Có Hóa Khoa, Hóa Quyền, Thiên Lương hội về thì có uy tín; gặp Hóa Kỵ, Kình Dương thì nên cẩn trọng để không tự vướng vào kiện cáo.
