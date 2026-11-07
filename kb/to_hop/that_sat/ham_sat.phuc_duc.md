---
key: to_hop.that_sat_ham_sat.phuc_duc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.84 (Thất Sát ở Phúc Đức nhập miếu thì hưởng phúc; hãm thêm Kình Đà, Linh Hỏa thì lao tâm phí lực); phần còn lại theo thông lệ']
scope: phuc_duc
when:
  all:
  - {palace_has: that_sat}
  - brightness_in:
      star: that_sat
      levels: [H]
  - any:
    - palace_has_any: &id001 [kinh_duong, da_la, hoa_tinh, linh_tinh]
    - count_at_least:
        stars: *id001
        min: 2
        where: tam_phuong
tests:
- {"expect": true, "at": "thin", "stars": {"thin": ["that_sat:H", "linh_tinh"]}}
- {"expect": false, "at": "thin", "stars": {"thin": ["that_sat:H"]}}
---
**Tính chất:** Cùng là Thất Sát ở Phúc Đức mà sách chia hai: miếu thì hưởng phúc, hãm thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì lao tâm phí lực. Thế này rơi vào vế sau.

**Biểu hiện:** Sức bỏ ra nhiều mà khó thấy kết quả tương xứng, dễ cáu gắt và tự trách. Hay lao vào việc mới để quên việc cũ. Đầu óc khó nghỉ, nhất là khi tiền bạc hay gia đình đang căng.

**Cần lưu ý:** Nên chọn ít việc và làm đến nơi. Có người cố vấn để kiểm tra quyết định khi đang nóng. Giữ giờ nghỉ và đi khám khi cơ thể báo mệt kéo dài.
