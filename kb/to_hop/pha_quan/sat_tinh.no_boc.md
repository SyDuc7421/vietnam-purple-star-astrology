---
key: to_hop.pha_quan_sat_tinh.no_boc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.88 (Phá Quân ở Nô Bộc gặp Kình Đà, Hỏa Linh, Không Kiếp: sách cho là nguy hiểm); phần còn lại theo thông lệ']
scope: no_boc
when:
  all:
  - {palace_has: pha_quan}
  - any:
    - palace_has_any: &id001 [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
    - count_at_least:
        stars: *id001
        min: 2
        where: tam_phuong
tests:
- {"expect": true, "at": "ngo", "stars": {"ngo": ["pha_quan:M", "da_la"]}}
- {"expect": false, "at": "ngo", "stars": {"ngo": ["pha_quan:M"]}}
---
**Tính chất:** Phá Quân vốn hay gây xáo trộn, gặp sát tinh thì sách cho là nguy hiểm ở cung này. Xáo trộn trong nhóm không còn là đổi mới mà dễ thành tổn thất thật.

**Biểu hiện:** Có thể một người rời đi kéo theo cả nhóm, hoặc tranh chấp với bạn làm ăn làm công việc đình trệ. Tiền và tài sản giao cho người khác giữ dễ thất thoát. Bạn bè xấu dễ kéo mình vào việc rắc rối.

**Cần lưu ý:** Nên thận trọng với người mới quen rủ làm chung, tách bạch tài sản cá nhân và tài sản chung, tìm hiểu kỹ trước khi ký kết. Ít mối quan hệ mà chắc thì an toàn hơn đông người mà lỏng.
