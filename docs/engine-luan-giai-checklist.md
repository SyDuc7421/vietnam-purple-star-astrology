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
- [x] 12. Reviewer agent cho báo cáo mẫu: `engine/tools/review_reports.py` (r1 → r2). Chạy r1 trên 8 bài eval1: 3/8 pass, điểm trung bình căn cứ 3.8, nhất quán 5.0, cụ thể 4.0, giọng 5.0, đủ tầng 3.2. Lỗi lặp: năm 2026 bị coi thiếu căn cứ (reviewer thiếu `subject`, sửa ở r2), bỏ giáp cung và Tứ Hóa hội chiếu, gán đắc tính cho sao không có (sửa prompt p16), luận phụ tinh ngoài tam phương cung chính không có KB (sửa context `7aa0d35`). Đang chạy lại eval4 + review r2 để so.
- [ ] 14. Eval4 với p16 (2 lá số × chu_de.su_nghiep_tai_chinh, luu_nien): 4/4 qua validator, 2 thử lại một lần (model ghi sai `section`, dẫn `sao.da_la` cho sao lưu chưa có KB; cả hai đã sửa `8131f14`). Token mỗi section 15–24k vào, 4.4–7.5k ra. Review r2 trên eval4 chưa đọc kết quả (`scratchpad/review4` của phiên 2026-11-12). Việc tiếp: chạy lại `eval_interpret.py` + `review_reports.py` với p17, so điểm đủ tầng với r1 (3.2); nếu vẫn < 4 thì nếu điểm đủ tầng vẫn < 4, thêm vào prompt danh sách tầng bắt buộc theo section (checklist trong output?) hoặc validator kiểm heading
- [x] 15. Cache dev: `DATABASE_URL` trỏ Postgres không chạy → mỗi lần gọi đều tốn model; thêm cache bộ nhớ dự phòng khi Postgres lỗi
- [ ] 13. Tứ Hóa đại hạn theo can cung — chờ người dùng quyết (Nam phái không thống nhất)

## Việc còn lại (cập nhật 2026-11-12, cuối phiên)

- [ ] 14b. Chạy eval5 với prompt p17 + reviewer r3 (`tools/eval_interpret.py --charts 3 --sections tong_quan,luu_nien,luu_nguyet,chu_de.su_nghiep_tai_chinh`, rồi `tools/review_reports.py`; ~24 lần gọi model). Mốc so: review r2 trên eval4 (p16) 0/3 pass, căn cứ 3.7, nhất quán 5.0, cụ thể 4.3, giọng 5.0, đủ tầng 3.7. Lỗi còn lặp: gán đắc tính cho sao không có (Phục Binh), gộp sao ở vị trí khác nhau trong một câu, nêu cách cục không có trong matches. Nếu đủ tầng vẫn < 4: thêm danh sách tầng bắt buộc theo section vào prompt hoặc validator kiểm heading; nếu lỗi cách cục còn: validator bắt tên cách cục ngoài matches (đã có, xem vì sao lọt).
- [ ] 13. Tứ Hóa đại hạn theo can cung — chờ người dùng quyết.
- [ ] 16. Xác nhận docs/decisions/010 (lưu nguyệt khởi từ lưu Đẩu Quân; phương án khác: từ cung tiểu hạn, đổi một dòng ở `facts.py`).
- [ ] 17. Đo chi phí theo giá model (đã có log token `[llm]`: 15–24k vào, 4–7.5k ra mỗi section).
- [ ] 18. Postgres cho dev hoặc bỏ `DATABASE_URL` trong `frontend/.env.local` (hiện cache chỉ sống trong bộ nhớ tiến trình).
