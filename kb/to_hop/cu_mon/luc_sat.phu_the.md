---
key: to_hop.cu_mon_luc_sat.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Cự Môn ở Phu Thê gặp Kình Dương, Đà La, Linh Tinh, Hỏa Tinh, Địa Không, Địa Kiếp thì hôn nhân nhiều lần), tr.166 (phú nôm: Cự Môn gặp Linh Tinh, Hỏa Tinh ở cung phối thì mối lái nhiều lần không thành); phần còn lại theo thông lệ']
book_notes:
- 'tr.82: sách cho là phải qua nhiều đời vợ.'
- 'tr.120, tr.166: Cự Môn gặp Linh Hỏa ở cung phối thì ba lần, bảy lần mối lái chẳng xong.'
scope: phu_the
when:
  all:
  - palace_has: cu_mon
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: ty, stars: {ty: ['cu_mon:V', linh_tinh], ngo: [hoa_tinh]}}
- {expect: false, at: ty, stars: {ty: ['cu_mon:V'], ngo: [hoa_tinh, linh_tinh]}, note: không có sát tinh trong cung}
---
**Tính chất:** Cự Môn ở Phu Thê đã chủ vợ chồng hay bất mãn. Có sát tinh tại cung và thêm sát tinh hội về, nhất là Hỏa Tinh, Linh Tinh, sách cho là đường hôn nhân nhiều lần trắc trở: khó thành ngay từ lúc tìm hiểu, hoặc thành rồi vẫn nhiều sóng gió. Cự Môn hãm thì rõ hơn.

**Biểu hiện:** Chuyện tìm hiểu hay dang dở: gần đến lúc quyết định thì có trục trặc, gia đình hai bên không thuận, hoặc chính mình đổi ý. Khi đã chung sống thì dễ cãi nhau vì lời nói nóng, chuyện cũ bị nhắc lại, người ngoài xen vào. Có những giai đoạn sống xa nhau, lạnh nhạt.

**Cần lưu ý:** Nên tìm hiểu đủ lâu, xem kỹ sự hợp nhau trong cách nói chuyện và giải quyết mâu thuẫn trước khi tiến xa. Lập gia đình muộn thường thuận hơn. Khi giận nên tạm dừng cuộc nói chuyện, quay lại lúc bình tĩnh. Có Hóa Khoa, Hóa Lộc, Thiên Lương, Tả Phù, Hữu Bật hội về thì nhẹ nhiều; thêm Hóa Kỵ, Đào Hoa thì nên giữ sự minh bạch.
