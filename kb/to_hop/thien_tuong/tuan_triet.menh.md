---
key: to_hop.thien_tuong_tuan_triet.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.36 (phú nôm: Thiên Tướng không sợ sát tinh, chỉ sợ Triệt), tr.164 (phú nôm số 41: Thiên Tướng gặp Tuần Triệt); phần còn lại theo thông lệ']
book_notes:
- 'tr.36, tr.164: Thiên Tướng gặp Tuần Triệt phú nôm đoán thân khó toàn, dễ bị đao súng, thương tật đầu mặt tay chân.'
scope: menh
when:
  all:
  - palace_has: thien_tuong
  - tuan_triet: any
tests:
- {expect: true, at: ti, triet: [ti], stars: {ti: ['thien_tuong:D']}}
- {expect: true, at: ngo, tuan: [ngo], stars: {ngo: ['thien_tuong:V', liem_trinh]}}
- {expect: false, at: ti, triet: [hoi], stars: {ti: ['thien_tuong:D']}, note: Triệt ở cung khác}
---
**Tính chất:** Phú nôm nói Thiên Tướng không ngại sát tinh nhưng rất kỵ Triệt (và Tuần): cái ấn bị chặn ngang, quyền có mà không dùng trọn được. Đây là chỗ hiếm hoi Thiên Tướng bị đổi tính chứ không chỉ bị giảm. Thiên Tướng miếu vượng gặp Tuần Triệt thì giống người tài bị trói tay một thời gian; hãm thì phải đi đường vòng nhiều hơn.

**Biểu hiện:** Tuổi trẻ hay bị chặn ở bước then chốt: hồ sơ trễ hạn, được hứa đề bạt rồi thôi, gần đạt thì đổi người. Có cảm giác làm nhiều mà danh phận không tương xứng, dễ sinh tự ái, khép mình. Thường phải rời môi trường gốc, tự dựng nghiệp ở chỗ khác mới thấy đường. Về thể chất, hay có va chạm, thương tích nhỏ ở đầu mặt, tay chân do bất cẩn. Thông lệ cho Tuần Triệt giảm dần sau tuổi trung niên, càng về sau càng thuận.

**Cần lưu ý:** Kiên nhẫn với giai đoạn đầu, tích lũy tay nghề thay vì trông vào chức danh. Nên làm việc có giấy tờ rõ ràng để không bị mất phần. Cẩn thận khi đi đường, làm việc với vật sắc, máy móc. Có Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt hội về thì có người gỡ cho.
