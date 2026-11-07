---
key: to_hop.thai_duong_ham_sat.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.88 (Thái Dương hãm ở Điền Trạch gặp Kình Đà, Linh Hỏa, Kiếp Không: sách cho là không có nhà đất); phần còn lại theo thông lệ']
book_notes: ['tr.88: chẳng có tấc đất cắm dùi']
scope: dien_trach
when:
  all:
  - {palace_has: thai_duong}
  - brightness_in:
      star: thai_duong
      levels: [H]
  - any:
    - palace_has_any: &id001 [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
    - count_at_least:
        stars: *id001
        min: 2
        where: tam_phuong
tests:
- {"expect": true, "at": "hoi", "stars": {"hoi": ["thai_duong:H", "da_la"]}}
- {"expect": false, "at": "hoi", "stars": {"hoi": ["thai_duong:H"]}}
---
**Tính chất:** Sách phân biệt Thái Dương miếu ở Điền Trạch được hưởng nghiệp cũ, còn hãm gặp sát tinh thì rất khó có nhà đất. Sao đã tối lại bị sát tinh, nên đường này cần nhiều công sức.

**Biểu hiện:** Có thể ở thuê lâu năm, đổi chỗ nhiều lần, hoặc gặp vướng về giấy tờ, sửa chữa, tranh chấp. Của gia đình để lại ít, hoặc có mà không đến được tay mình.

**Cần lưu ý:** Nên tìm hiểu kỹ pháp lý trước khi đặt cọc hay ký kết, không tham chỗ rẻ mà giấy tờ chưa rõ. Tích lũy đều cho chặng về sau.
