---
key: to_hop.tham_lang_khoa_quyen.menh
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.153 (Tham Lang tính lãng đãng, gặp Khoa Quyền thì việc học tinh thông), tr.69 (thêm Khoa Quyền Lộc thì tài văn võ); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: tham_lang
  - palace_has_any: [hoa_khoa, hoa_quyen]
  - tam_phuong_has_all: [hoa_khoa, hoa_quyen]
tests:
- {expect: true, at: ngo, stars: {ngo: ['tham_lang:V', hoa_quyen], tuat: [hoa_khoa]}}
- {expect: false, at: ngo, stars: {ngo: ['tham_lang:V', hoa_quyen]}, note: thiếu Hóa Khoa}
---
**Tính chất:** Tham Lang vốn ham chơi, tính lãng đãng, khó ngồi yên với sách vở. Sách cho rằng gặp Hóa Khoa và Hóa Quyền thì học hành lại tinh thông: Hóa Khoa đem nề nếp và tiếng tăm học vấn, Hóa Quyền đem ý chí, sự nghiêm túc để theo đến cùng. Theo thông lệ, khi Tham Lang hãm thì mức này giảm.

**Biểu hiện:** Học được nhiều thứ và học đến nơi, nhất là những ngành gắn với thực hành, giao tiếp, nghệ thuật, kinh doanh. Có bằng cấp, chứng chỉ, chuyên môn được người khác công nhận; dễ biến sở thích thành nghề. Cái khéo và sức hút của Tham Lang có chuyên môn đỡ phía sau nên dễ có uy tín, được giao việc quản lý.

**Cần lưu ý:** Vẫn có những giai đoạn chán học, ham vui; nên chọn môn mình thật sự thích và đặt mốc học rõ ràng. Có Hóa Lộc, Tả Phù, Hữu Bật thì học xong dễ ra tiền, ra vị trí; gặp Hóa Kỵ hay Địa Không, Địa Kiếp thì đường học hay đứt đoạn, cần kiên trì hơn.
