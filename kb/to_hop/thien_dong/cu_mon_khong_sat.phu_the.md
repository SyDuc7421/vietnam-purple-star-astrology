---
key: to_hop.thien_dong_cu_mon_khong_sat.phu_the
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Cự Môn cùng Thiên Đồng ở Phu Thê: vợ thông minh, lanh lợi; Thiên Đồng cùng Cự Môn thêm sát tinh: có khắc); phần còn lại theo thông lệ']
scope: phu_the
when:
  all:
  - palace_has_all: [thien_dong, cu_mon]
  - not:
      palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {"expect": true, "at": "suu", "stars": {"suu": ["thien_dong", "cu_mon"]}}
- {"expect": false, "at": "suu", "stars": {"suu": ["thien_dong", "cu_mon", "dia_kiep"]}}
---
**Tính chất:** Sách cho Cự Môn cùng Thiên Đồng ở Phu Thê là bạn đời thông minh, lanh lợi; có sát tinh mới thành khắc, nên ở đây xét trường hợp không có sát tinh trong cung. Cặp này ở Sửu, Mùi đều hãm, nên cái lanh lợi của bạn đời đi kèm những lời nói dễ làm nhau buồn.

**Biểu hiện:** Bạn đời nhanh miệng, biết chuyện, hay nhận ra điều mình bỏ sót. Có thể buồn vì những lời vô ý nhưng rồi cũng qua. Người kia hay giữ trong lòng lâu hơn mình tưởng.

**Cần lưu ý:** Nên khen khi thấy đáng khen, vì Cự Môn hay chỉ nghe được lời chê. Có điều buồn thì nói sớm, tránh để lâu thành khoảng cách.
