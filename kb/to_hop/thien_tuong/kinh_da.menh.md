---
key: to_hop.thien_tuong_kinh_da.menh
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.35 (Thiên Tướng hãm gặp Liêm Tham Vũ Phá cùng Dương Đà xung phá thì dùng tài tháo vát mà an thân), tr.69 (Thiên Tướng gặp Vũ Khúc, Phá Quân và Dương Đà, Linh Hỏa thì làm thợ, buôn bán hoặc theo đường tu hành); điều kiện: Kình Đà đồng cung và Thiên Tướng hãm hoặc đồng cung Vũ Khúc, Liêm Trinh; phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_tuong
  - palace_has_any: [kinh_duong, da_la]
  - any:
    - brightness_in: {star: thien_tuong, levels: [H]}
    - palace_has_any: [vu_khuc, liem_trinh]
tests:
- {expect: true, at: mao, stars: {mao: ['thien_tuong:H', kinh_duong], dau: [liem_trinh, pha_quan]}}
- {expect: true, at: than, stars: {than: ['thien_tuong:M', vu_khuc, da_la]}}
- {expect: false, at: mao, stars: {mao: ['thien_tuong:H'], dau: [liem_trinh, pha_quan, kinh_duong]}, note: Kình Dương chỉ ở đối cung, không đồng cung}
- {expect: false, at: suu, stars: {suu: ['thien_tuong:D', da_la]}, note: Thiên Tướng không hãm, không có Vũ Khúc, Liêm Trinh}
---
**Tính chất:** Thiên Tướng là sao giữ ấn, cần môi trường có trật tự để phát huy. Kình Dương (cứng, cắt) hoặc Đà La (dây dưa, trì kéo) đóng ngay trong Mệnh làm cái ấn bị va đập: đường quan chức, đường được giao quyền khó đi thẳng. Sách không cho là hỏng, mà cho là phải tự xoay xở, sống bằng tài tháo vát và tay nghề. Thiên Tướng hãm ở Mão, Dậu thì rõ nhất; miếu vượng thì chỉ là vất vả hơn người cùng cảnh.

**Biểu hiện:** Đời làm việc nhiều ngả, hay tự làm chủ một nghề cụ thể: thợ kỹ thuật, sửa chữa, kinh doanh nhỏ, buôn bán qua lại, dịch vụ cần tay chân và sự nhanh nhạy. Gặp Kình Dương thì tính thẳng, nóng, dễ đụng cấp trên; gặp Đà La thì hay vướng thủ tục, việc kéo dài, phải làm lại. Một số người tìm đến đời sống tâm linh để giữ tâm an. Vẫn hay bênh người yếu, đôi khi vì thế mà vạ lây.

**Cần lưu ý:** Hợp con đường có nghề trong tay hơn là trông vào chức vị. Nên bớt nóng khi tranh luận, tránh đứng ra bảo lãnh cho người khác. Có Tả Phù, Hữu Bật, Lộc Tồn hoặc Hóa Khoa hội về thì sự tháo vát thành việc lớn; thêm Hỏa Tinh, Linh Tinh thì càng nhiều biến động, nên cẩn thận khi làm việc với máy móc, vật sắc.
