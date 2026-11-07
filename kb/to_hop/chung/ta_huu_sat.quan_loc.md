---
key: to_hop.chung_ta_huu_sat.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.80 (Tả Phù ở Quan Lộc bị Kình Đà, Không Kiếp, Linh Hỏa: hay gặp tai tiếng; Hữu Bật gặp Kình Đà, Linh Hỏa: dễ bị truất giáng); phần còn lại theo thông lệ']
book_notes: ['tr.80: Hữu Bật gặp Kình Đà, Linh Hỏa thường bị truất giáng']
scope: quan_loc
when:
  all:
  - any:
    - all:
      - {palace_has: ta_phu}
      - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
    - all:
      - {palace_has: huu_bat}
      - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["ta_phu", "dia_kiep"]}}
- {"expect": true, "at": "ty", "stars": {"ty": ["huu_bat", "linh_tinh"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["huu_bat", "dia_kiep"]}, "note": "dòng Hữu Bật không nói Không Kiếp"}
- {"expect": false, "at": "ty", "stars": {"ty": ["ta_phu"]}}
---
**Tính chất:** Tả Phù, Hữu Bật ở Quan Lộc vốn là có người giúp; gặp sát tinh thì sách cho là hay gặp tai tiếng, dễ bị hạ chức. Người đỡ mình cũng có thể chính là nguồn phiền phức.

**Biểu hiện:** Có thể bị liên lụy vì cấp dưới, cộng sự làm sai; bị nói xấu trong tổ chức; hoặc phe mình mất thế thì mình bị ảnh hưởng theo. Có giai đoạn có thể mất vị trí.

**Cần lưu ý:** Nên kiểm tra việc người khác làm thay mình trước khi ký và đừng gắn sự nghiệp chặt vào một người. Lưu lại hồ sơ, văn bản giao việc rõ ràng.
