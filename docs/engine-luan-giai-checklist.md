# Checklist cải thiện engine luận giải

Từ khảo sát `docs/research/2026-11-12-engine-luan-giai-co-phi.md`. Làm theo thứ tự, mỗi mục một commit, test xanh mới sang mục sau. Cập nhật 2026-11-12.

- [x] 1. Fact hạn đối chiếu lá số gốc, Lưu Tứ Hóa năm xem, lưu niên có bối cảnh đại hạn, prompt p11 (mâu thuẫn, ba loại kết luận, mức chắc, Tổng kết) — `ecb67b9`
- [x] 2. Section chuyên đề `chu_de.*` (sự nghiệp-tiền bạc, tình duyên-gia đạo, sức khỏe) — `4ed011f`
- [x] 3. Section lưu nguyệt `luu_nguyet` (tháng Giêng tại lưu Đẩu Quân, docs/decisions/010) — `4b3e6db`
- [x] 4. Hỏi thêm một câu về lá số: section `hoi`, context toàn lá số + hạn + lưu nguyệt, prompt theo mẫu B (kết luận tạm, căn cứ, phản chứng, thời điểm, điều cần kiểm chứng), ô nhập câu hỏi dưới phần luận giải, câu hỏi vào cache key
- [x] 5. Bản đồ đại hạn trong `tong_quan`: fact `f.han.dai_han.<cung>` cho mọi chặng (tuổi, cung, chính tinh), prompt thêm đoạn "Các chặng đời" (giai đoạn mở rộng / tích lũy / điều chỉnh) và đoạn "Nghiệm lý" (3–5 câu hỏi theo mốc tuổi đã qua để người xem tự đối chiếu)
- [x] 6. Validator cho section mới: `luu_nguyet` phải đủ 12 heading "Tháng N"; số tháng chỉ 1–12; "Lưu Hóa X" chỉ khi có fact luu_tu_hoa tương ứng; `hoi` không trả lời ngoài lá số
- [x] 7. Fallback cho section mới (chu_de giữ ghép KB cung chính): `luu_nguyet` ghép 12 dòng từ fact (tháng, cung, chính tinh); `chu_de.*` ghép KB cung chính rồi cung liên quan; `hoi` trả lời bằng KB cung liên quan nhất
- [x] 8. Công cụ đo offline `engine/tools/scan_context.py`: quét 60 năm × 12 giờ × 2 giới × mọi section, báo kích thước context, key KB bị thiếu (có trong keys mà không có entry), section lỗi; rồi bổ sung KB thiếu
- [x] 9. KB hạn: viết lại `han/dai_han.<cung>.md`, `han/tieu_han.<cung>.md` (đang là bản nháp AI) theo khung đối chiếu cung gốc, có "Nên tận dụng / Nên giữ / Dấu hiệu nhận ra"
- [x] 10. Hiển thị trên bàn lá số: nhãn tháng âm lịch (lưu nguyệt) và Lưu Tứ Hóa ở ô cung của năm xem, lấy từ facts engine (`/api/facts`)
- [x] 11. Chạy model thật (AI3) lần đầu 2026-11-12, `tools/eval_interpret.py`, model mặc định `gpt-6-luna`, 2 lá số × tong_quan, luu_nien, luu_nguyet, chu_de.su_nghiep_tai_chinh: 8/8 qua validator, 3 bài thử lại một lần (2 do validator chưa nhận sao trong `dai_han.chinh`, đã sửa `9307d51`; 1 do model bịa kb_key `thien_giai.tat_ach`), 50–143 giây một section, 4.3–7.2k ký tự, 8–14 đoạn; chất lượng đọc tay: đúng khung, có căn cứ, lưu nguyệt đủ 12 tháng kèm nên/tránh. Còn: đo chi phí token, chạy thêm 3 lá số và các section còn lại; cache Postgres chưa chạy ở máy dev (`DATABASE_URL` trỏ 5432 không có DB) nên mỗi lần gọi đều tốn model
- [ ] 12. Reviewer agent cho báo cáo mẫu (SPEC §7.7) — sau 11
- [ ] 13. Tứ Hóa đại hạn theo can cung — chờ người dùng quyết (Nam phái không thống nhất)
