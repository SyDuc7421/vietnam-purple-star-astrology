---
key: to_hop.liem_trinh_sat_tinh.no_boc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.87 (Liêm Trinh ở Nô Bộc bị Kình Đà, Linh Hỏa: bị lường gạt; hãm thì người giúp việc hay phản; Không Kiếp là phần thêm theo thông lệ); phần còn lại theo thông lệ']
scope: no_boc
when:
  all:
  - {palace_has: liem_trinh}
  - any:
    - palace_has_any: &id001 [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
    - count_at_least:
        stars: *id001
        min: 2
        where: tam_phuong
tests:
- {"expect": true, "at": "mui", "stars": {"mui": ["liem_trinh:D", "hoa_tinh"]}}
- {"expect": false, "at": "mui", "stars": {"mui": ["liem_trinh:D"]}}
---
**Tính chất:** Liêm Trinh gặp sát tinh ở Nô Bộc, sách cho là dễ bị lường gạt. Sao vừa hơn thua vừa nóng nên cái khéo của người quanh mình không phải lúc nào cũng thành thật.

**Biểu hiện:** Dễ gặp người nói hay, trình bày đẹp, về sau sổ sách và lời hứa không khớp. Có thể bị giấu thông tin, kê khống, hoặc bị dùng tên mình để làm việc riêng. Đi kèm là bực bội và mất niềm tin vào người chung quanh.

**Cần lưu ý:** Nên đối chiếu số liệu định kỳ, tách người giữ tiền với người ghi sổ, và xem kỹ giấy tờ trước khi ký thay hay cho mượn danh nghĩa.
