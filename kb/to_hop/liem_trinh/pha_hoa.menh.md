---
key: to_hop.liem_trinh_pha_hoa.menh
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.29 (Liêm Trinh, Phá Quân, Hỏa Tinh ở hãm địa), tr.40 (Phá Quân cùng Liêm Trinh và Hỏa Linh thì vất vả bôn ba), tr.163 (Liêm, Hỏa, Không Kiếp, Phá Quân ở hãm cung); phần còn lại theo thông lệ']
book_notes:
- 'tr.29: Liêm Trinh, Phá Quân, Hỏa Tinh ở hãm địa sách đoán bất đắc kỳ tử, tự trầm hoặc tự ải.'
- 'tr.163: Liêm, Hỏa, Không Kiếp, Phá Quân ở hãm cung sách cũng đoán tự ải.'
- 'tr.154: Phá Quân, Liêm Trinh gặp Hỏa Tinh thường gặp tai nạn nghề nghiệp nặng'
scope: menh
when:
  all:
  - palace_has: [liem_trinh, pha_quan]
  - tam_phuong_has_any: [hoa_tinh]
tests:
- {expect: true, at: mao, stars: {mao: ['liem_trinh:H', pha_quan], hoi: [hoa_tinh]}}
- {expect: false, at: mao, stars: {mao: ['liem_trinh:H', pha_quan], thin: [hoa_tinh]}, note: Hỏa Tinh ở ngoài tam phương}
---
**Tính chất:** Liêm Trinh, Phá Quân đồng cung ở Mão, Dậu đều hãm: một sao cứng, một sao phá, cả hai cùng ưa thay đổi. Gặp thêm Hỏa Tinh (lửa, gấp) thì sách xếp vào thế rất nặng: đời vất vả, bôn ba, có lúc dồn đến bế tắc. Gặp thêm Địa Không, Địa Kiếp thì sách càng kiêng.

**Biểu hiện:** Tính nóng, quyết nhanh, làm mạnh tay, dễ đập đi làm lại nhiều lần. Đổi nghề, đổi chỗ ở thường xuyên, ít khi được yên một chỗ. Khi việc hỏng hay bị dồn ép thì cảm xúc lên xuống mạnh, dễ tự trách, thu mình, bi quan mà không nói với ai. Có thể có những quyết định bốc đồng lúc nóng giận rồi hối tiếc.

**Cần lưu ý:** Nên có vài người tin cậy để nói chuyện khi gặp chuyện lớn; đừng tự gánh một mình. Khi thấy buồn chán, mất ngủ kéo dài thì nên tìm đến chuyên gia tâm lý. Tập dừng lại một nhịp trước khi quyết. Tránh chơi các trò mạo hiểm, cẩn thận lửa, nước. Có Thiên Lương, Lộc Tồn, Hóa Khoa hội về thì nhẹ hẳn, nhờ có người kéo lại.
