---
key: to_hop.thai_duong_hoa_khoa.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.49 và tr.153 (phú về Hóa Khoa: Hóa Khoa đi theo Thái Dương hãm, như ở Tuất, thì như cây non không lớn được, khó về thi cử, công danh); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: [thai_duong, hoa_khoa]
  - brightness_in: {star: thai_duong, levels: [H]}
tests:
- {expect: true, at: tuat, stars: {tuat: ['thai_duong:H', 'hoa_khoa:V']}}
- {expect: false, at: thin, stars: {thin: ['thai_duong:V', 'hoa_khoa:V']}, note: Thái Dương vượng, không hãm}
- {expect: false, at: tuat, stars: {tuat: ['thai_duong:H'], dan: [hoa_khoa]}, note: Hóa Khoa không đồng cung}
---
**Tính chất:** Hóa Khoa là sao của danh tiếng, thi cử, bằng cấp. Đi cùng Thái Dương sáng thì danh rạng; nhưng khi Thái Dương hãm (Tuất, Hợi, Tý, Thân, Dậu), sách ví Hóa Khoa như mầm cây thiếu nắng: có hạt giống tốt mà khó lớn. Cái danh có, nhưng không đủ sáng để thành chức vị tương xứng.

**Biểu hiện:** Học hành, chuyên môn thường khá, được khen là giỏi, nhưng thi cử, xét tuyển, đề bạt hay lỡ một nhịp: thiếu điểm sát nút, hồ sơ chậm, người khác được chọn. Công việc có tiếng trong nội bộ mà ra ngoài ít người biết. Dễ làm phần chuyên môn sau lưng người khác đứng tên. Danh thường đến muộn, sau nhiều năm bền bỉ.

**Cần lưu ý:** Nên chuẩn bị kỹ và sớm cho các kỳ thi, hồ sơ; có kế hoạch dự phòng khi một lần không thành. Chủ động ghi nhận đóng góp của mình bằng sản phẩm, văn bản có tên. Chọn môi trường coi trọng thực lực lâu dài hơn môi trường cần nổi bật nhanh. Có Hóa Lộc, Hóa Quyền, Thiên Khôi, Thiên Việt hội về thì bù được nhiều; gặp Kình Dương, Đà La, Địa Không, Địa Kiếp thì đường công danh càng chậm.
