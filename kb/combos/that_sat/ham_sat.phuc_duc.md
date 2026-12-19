---
key: combo.that_sat_ham_sat.phuc_duc
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.84 (Thất Sát ở Phúc Đức nhập miếu thì hưởng phúc; hãm thêm Kình Đà, Linh Hỏa thì lao tâm phí lực); bản Hán văn cho Thất Sát thấp nhất là bình ở Tỵ, Hợi nên đọc vế hãm là hai cung này (diễn giải); phần còn lại theo thông lệ']
scope: phuc_duc
when:
  all:
  - {palace_has: that_sat}
  - brightness_in:
      star: that_sat
      levels: [B]
  - any:
    - palace_has_any: &id001 [kinh_duong, da_la, hoa_tinh, linh_tinh]
    - count_at_least:
        stars: *id001
        min: 2
        where: trine
tests:
- {"expect": true, "at": "ti", "stars": {"ti": ["that_sat:B", "tu_vi", "linh_tinh"]}}
- {"expect": false, "at": "ti", "stars": {"ti": ["that_sat:B", "tu_vi"]}}
---
**Tính chất:** Cùng là Thất Sát ở Phúc Đức mà sách chia hai: miếu thì hưởng phúc, ở chỗ yếu thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì lao tâm phí lực. Ở Tỵ, Hợi Thất Sát yếu nhất, nên thế này rơi vào vế sau; có Tử Vi ngồi cùng thì về già nhẹ dần.

**Biểu hiện:** Sức bỏ ra nhiều mà khó thấy kết quả tương xứng, dễ cáu gắt và tự trách. Hay lao vào việc mới để quên việc cũ. Đầu óc khó nghỉ, nhất là khi tiền bạc hay gia đình đang căng.

**Cần lưu ý:** Nên chọn ít việc và làm đến nơi. Có người cố vấn để kiểm tra quyết định khi đang nóng. Giữ giờ nghỉ và đi khám khi cơ thể báo mệt kéo dài.
