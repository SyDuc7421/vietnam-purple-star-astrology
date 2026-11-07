---
key: to_hop.chung_loc_ton_sat_hao.no_boc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.88 (Lộc Tồn ở Nô Bộc: người dưới đông, biết bảo vệ chủ; thấy Tứ Sát, Hao thì chỉ tốn cơm); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: no_boc
when:
  all:
  - {palace_has: loc_ton}
  - any:
    - palace_has_any: [dai_hao, tieu_hao]
    - tam_phuong_has_any: [hoa_tinh, linh_tinh]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["loc_ton", "dai_hao"]}}
- {"expect": true, "at": "ty", "stars": {"ty": ["loc_ton"], "thin": ["hoa_tinh"]}, "note": "Hỏa Tinh hội về"}
- {"expect": false, "at": "ty", "stars": {"ty": ["loc_ton"], "hoi": ["kinh_duong"], "suu": ["da_la"]}, "note": "Kình Đà giáp luôn có, không tính"}
---
**Tính chất:** Lộc Tồn ở Nô Bộc vốn tốt: nhiều người giúp, biết giữ cho mình. Thêm Hao hoặc sát tinh thì sách đảo lại: đông người mà chỉ thêm tốn, không giúp được gì. Kình Dương, Đà La luôn kề hai bên Lộc Tồn nên ở đây xét Hao đồng cung hoặc Hỏa Tinh, Linh Tinh hội về.

**Biểu hiện:** Chi phí nuôi nhóm, đãi bạn bè, giúp đỡ người quen chiếm nhiều mà hiệu quả thấp. Tiền ra đều đặn nhưng khó thấy kết quả. Hay bị nhờ vả, vay mượn vì người khác nghĩ mình dư dả.

**Cần lưu ý:** Nên đặt mức chi cho quan hệ và đo xem mỗi vị trí làm ra gì. Cân nhắc khi cho vay, bảo lãnh cho người quen; từ chối sớm dễ hơn đòi lại sau.
