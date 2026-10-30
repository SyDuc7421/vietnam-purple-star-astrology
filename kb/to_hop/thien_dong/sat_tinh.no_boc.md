---
key: to_hop.thien_dong_sat_tinh.no_boc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.87 (Thiên Đồng ở Nô Bộc thì người dưới đắc lực, bị Dương Đà, Không Kiếp thì phản chủ); phần còn lại theo thông lệ']
scope: no_boc
when:
  all:
  - palace_has: thien_dong
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - all:
      - palace_has_any: [dia_khong, dia_kiep]
      - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: hoi, stars: {hoi: ['thien_dong:M', dia_khong, dia_kiep]}}
- {expect: true, at: hoi, stars: {hoi: ['thien_dong:M', 'da_la:H']}, note: Đà La đồng cung}
- {expect: false, at: hoi, stars: {hoi: ['thien_dong:M', dia_kiep]}, note: thiếu Địa Không}
---
**Tính chất:** Thiên Đồng ở Nô Bộc vốn cho bạn bè, người dưới hiền và đắc lực. Kình Dương, Đà La (va chạm, ngấm ngầm) hoặc Địa Không, Địa Kiếp (mất mát, hụt hẫng) phá vào thì sách nói người dưới quay lại chống chủ. Cái hiền của Thiên Đồng khiến mình dễ tin, nên khi gặp người không tốt thì thiệt nhiều hơn.

**Biểu hiện:** Người làm cùng, nhân viên, bạn bè lúc đầu dễ chịu nhưng có thể đổi thái độ khi quyền lợi va nhau. Dễ gặp cảnh giao việc rồi bị làm sai, làm dở, hoặc người cũ ra ngoài mang theo khách hàng, bí quyết. Cho bạn mượn tiền, đứng ra bảo lãnh dễ khó đòi. Mối quan hệ hay đứt vì chuyện tiền nong hơn là chuyện tình cảm.

**Cần lưu ý:** Phân rõ quyền lợi, trách nhiệm bằng văn bản ngay từ đầu, kể cả với người quen. Thận trọng khi cho vay, bảo lãnh. Giao việc quan trọng theo từng bước, có kiểm tra. Có Thái Âm, Thiên Lương sáng hoặc Tả Phù, Hữu Bật hội về thì vẫn có người trung thành ở bên.
