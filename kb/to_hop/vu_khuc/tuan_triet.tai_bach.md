---
key: to_hop.vu_khuc_tuan_triet.tai_bach
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.80 (Vũ Khúc ở Tài Bạch tối kỵ Không Vong), tr.139 (Vũ Khúc gặp Không Vong kiếm ba tiêu bốn); Không Vong hiểu là Tuần, Triệt theo tr.139; phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: tai_bach
when:
  all:
  - palace_has: vu_khuc
  - tuan_triet: any
tests:
- {expect: true, at: ngo, tuan: [ngo, mui], stars: {ngo: ['vu_khuc:V', 'thien_phu:M']}}
- {expect: true, at: ngo, triet: [ti, ngo], stars: {ngo: ['vu_khuc:V', 'thien_phu:M']}}
- {expect: false, at: ngo, tuan: [thin, ti], stars: {ngo: ['vu_khuc:V', 'thien_phu:M']}, note: Tuần ở cung khác}
---
**Tính chất:** Vũ Khúc là sao tài, ở Tài Bạch là đắc vị. Nhưng sách nói Vũ Khúc ở Tài Bạch rất kỵ Không Vong (Tuần, Triệt): sao tài rơi vào chỗ trống thì sức tụ tiền bị cắt. Sách tả là kiếm được ba mà tiêu mất bốn.

**Biểu hiện:** Làm ra tiền không ít nhưng cuối tháng vẫn hụt: chi tiêu vượt thu, khoản bất ngờ cứ xuất hiện, tiền vào tay chưa kịp giữ đã có chỗ phải trả. Kế hoạch tài chính hay bị gián đoạn; đầu tư thường chậm sinh lời hơn dự tính. Tuổi trẻ thường rõ hơn, về sau quen cách quản lý thì đỡ.

**Cần lưu ý:** Nên ghi chép thu chi, đặt phần tiết kiệm tự động trích ngay khi có thu nhập. Hạn chế vay mượn, cho vay, bảo lãnh, cho vay, bảo lãnh. Có Lộc Tồn, Hóa Lộc, Thiên Phủ hội về thì có chỗ bù; gặp thêm Địa Không, Địa Kiếp hay Đại Hao thì hao hụt càng rõ, nên chi tiêu thận trọng hơn.
