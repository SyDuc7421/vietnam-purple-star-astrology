---
key: to_hop.thien_phu_khong_kiep.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.67 (Thiên Phủ gặp Không Kiếp đồng cung không hay); phần còn lại theo thông lệ']
book_notes:
- 'tr.67: Thiên Phủ thủ Mệnh bị Không Kiếp đồng cung sách cho là không hay, chỉ hưởng phúc được ở chốn thiền môn.'
scope: menh
when:
  all:
  - palace_has: thien_phu
  - palace_has_any: [dia_khong, dia_kiep]
  - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: hoi, stars: {hoi: ['thien_phu:D', dia_khong, dia_kiep]}}
- {expect: true, at: suu, stars: {suu: ['thien_phu:M', dia_kiep], dau: [dia_khong]}, note: Địa Không ở tam hợp}
- {expect: false, at: suu, stars: {suu: ['thien_phu:M', dia_kiep]}, note: thiếu Địa Không}
---
**Tính chất:** Địa Không, Địa Kiếp là cặp sao làm hao, làm trống. Thiên Phủ vốn là kho chứa; gặp Không Kiếp ở Mệnh thì kho dễ thủng, sách cho là không hay, chỉ hợp sống an phận, hướng về đời sống tu dưỡng. Ý chính: con đường vật chất kém bền, còn đời sống tinh thần lại có chiều sâu.

**Biểu hiện:** Người có lòng tốt, hay nghĩ về lẽ được mất, sớm chán cảnh tranh giành. Kế hoạch tiền bạc hay đứt giữa chừng: tiền vào rồi đi vì lý do khó lường; góp vốn, đầu tư theo cảm hứng dễ hụt. Tâm trạng lên xuống, có lúc muốn buông hết. Hợp những việc thiên về tri thức, nghiên cứu, chăm sóc, giáo dục, tâm linh hơn là buôn bán mạo hiểm. Thường càng lớn tuổi càng thấy an khi sống giản dị.

**Cần lưu ý:** Giữ khoản dự phòng, tránh bảo lãnh hay cho vay lớn, xem kỹ giấy tờ trước khi góp vốn. Nuôi một sở thích tinh thần giúp cân bằng. Có Lộc Tồn, Hóa Lộc, Thiên Khôi, Thiên Việt hội về thì giữ được của hơn; thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì hao hụt rõ hơn.
