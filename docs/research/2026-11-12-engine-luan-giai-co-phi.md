# Khảo sát engine luận giải có phí và việc đã áp dụng

Ngày 2026-11-12. Mục đích: xem các sản phẩm luận giải Tử Vi trả phí cấu trúc bài luận thế nào, đối chiếu với pipeline `context.py` + prompt (SPEC §7), chọn chỗ sửa.

## 1. Sản phẩm đã xem

Việt Nam (đọc trang chủ, không mua): tuvidaiviet.com, xem-tuvi.com, xtuvi.com, aituvi.com, luanmenh.vn, tuvisonkhiem.vn. Đài Loan, tiếng Anh: click108.com.tw (財富命盤, 九星事業財富命盤), starkami.com, xuanzhang.app, purpletome.com, kaucim.ai. Tài liệu phương pháp: duandigi/tu-vi-dau-so-research (`references/REASONING_ENGINE.md`, `OUTPUT_CONTRACT.md`, `LUCK_CYCLE_ENGINE.md`, `PALACE_CROSS_REFERENCE.md`).

## 2. Điểm chung của bài luận trả phí

- **Ba tầng thời gian**: đại hạn 10 năm, lưu niên, rồi tháng (xem-tuvi: Nên/Tránh từng tháng; aituvi: Nguyệt Vận; click108: tháng vượng nhất, yếu nhất). Lưu niên luôn đặt trong bối cảnh đại hạn.
- **Chuyên đề xuyên cung** thay vì chỉ từng cung: Sự nghiệp và Tài chính, Tình duyên và Gia đạo, Sức khỏe (tuvidaiviet gói Tiêu chuẩn; xem-tuvi gói Luận Chuyên Sâu; starkami 5–6 mặt; click108 bán riêng từng chuyên đề).
- **Khung kết**: điểm mạnh nên phát huy, điểm cần thận trọng, gợi ý hành động (xtuvi, luanmenh, xuanzhang chương 4, OUTPUT_CONTRACT mẫu A mục 13: ba điểm mạnh, ba điểm cần quản trị, ba giai đoạn quan trọng, giới hạn của bản luận).
- **Cá nhân hóa**: ô "Công việc", "Mối quan hệ" (tuvidaiviet, đã có ở đây), hỏi thêm 1–3 câu theo lá số (tuvidaiviet, xem-tuvi, aituvi chat).
- **Không ai chấm điểm cung**. Chỉ có độ sáng sao, "chỉ số" theo chủ đề (click108: 財運指數, 破財指數, đường vận 10 năm), và độ tin cậy dự đoán (purpletome). tu-vi-dau-so-research phủ nhận rõ việc cộng trừ sao thành điểm.
- Không trang nào mô tả việc kiểm điều kiện cách cục và đánh dấu cách bị phá (engine này đã có qua rule + modifier).

## 3. Quy tắc luận đáng dùng (tu-vi-dau-so-research)

- Thứ tự chứng cứ: sao và Tứ Hóa tọa thủ chính cung > bộ sao đồng cung, tam phương thành cách > xung chiếu, giáp cung > đại vận > lưu niên. Chỉ để xếp chứng cứ, không thành điểm số.
- Bốn kiểu mâu thuẫn: chính cung tốt tam phương xấu; chính cung yếu tam phương tốt; gốc tốt vận xấu; gốc khó vận tốt. Mỗi kiểu có cách kết luận riêng.
- Ba loại kết luận: cấu trúc, kịch bản, thời điểm. Không nâng cấu trúc thành thời điểm khi chưa xem vận.
- Sự kiện lớn cần tối thiểu ba dấu hiệu độc lập: gốc, cung chức năng, vận kích hoạt. Thời điểm chỉ nói "dễ", "có khả năng".
- Thứ tự luận hạn: gốc → đại vận → tiểu vận → lưu niên → lưu nguyệt; sao lưu chỉ kích hoạt. Đại vận gọi tên tính chất (mở rộng, tái cấu trúc, tích lũy, điều chỉnh), xét đầu, giữa, cuối vận.

## 4. Đã áp dụng (commit này)

- `facts.py`: fact hạn mang lớp đối chiếu lá số gốc (`tam_hop`, `xung`, `trung` Mệnh/Thân, `tuan_triet`, `giai_doan`, `trung_dai_han`, `luu_thai_tue`); fact mới `f.han.luu_tu_hoa.<x>` (Tứ Hóa theo can năm xem, kèm `hoa_goc` để luận Lộc Kỵ gặp nhau).
- `context.py`: `luu_nien` mang cả đại hạn (fact, chính tinh cung đại hạn, KB `dai_han.<cung>`) và Lưu Tứ Hóa + KB `hoa_<x>.<cung>`.
- Prompt p11: thứ tự nặng nhẹ giữa các tầng, bốn kiểu mâu thuẫn, không cộng trừ sao, ba loại kết luận, mức chắc theo số căn cứ, khối "Luận hạn", đoạn "Tổng kết" theo khung điểm mạnh / cần quản trị / chưa đủ căn cứ.
- `kb/han/huong_dan.md` v4 theo cùng thứ tự.
- Section chuyên đề `chu_de.<su_nghiep_tai_chinh|tinh_duyen_gia_dao|suc_khoe>` (`context.TOPICS`): gom cung chính và cung chức năng, fact tổng hợp, cách cục, tổ hợp, câu phú của mọi cung, kèm hạn hiện tại; prompt p12 luận theo câu hỏi của chủ đề; nút gọi theo yêu cầu trong `interpretation.tsx`. Kích thước context ngang `tong_quan` (≈ 11–24k ký tự KB).

## 5. Chưa làm, theo thứ tự nên làm

1. ~~Section chuyên đề~~ (đã làm, xem mục 4).
2. ~~Lưu nguyệt~~ (đã làm: section `luu_nguyet`, tháng Giêng tại lưu Đẩu Quân, docs/decisions/010; prompt p13 viết 12 đoạn theo tháng).
3. ~~Hỏi thêm một câu~~ (đã làm: section `hoi`, context cả lá số, prompt p14 theo mẫu B rút gọn; câu hỏi ≤ 300 ký tự vào cache key).
4. **Tứ Hóa đại hạn** theo can cung đại hạn (`palaces[].stem` đã có): Bắc phái dùng nhiều, Nam phái Việt không thống nhất, nên chưa thêm. Nếu thêm thì làm như Lưu Tứ Hóa (fact, không vào Chart).
5. **Nghiệm lý**: câu hỏi kiểm chứng theo mốc tuổi, năm (mẫu A mục 12) để người xem tự đối chiếu; cần UI thu phản hồi.

## 6. Chạy thử model thật (2026-11-12)

`engine/tools/eval_interpret.py`, model `gpt-6-luna`, 2 lá số × 4 section: 8/8 qua validator, 3 bài thử lại một lần, 50–143 giây một section, 4.3–7.2k ký tự. Lỗi validator gặp: nhắc sao từ fact `dai_han.chinh` (validator chưa gom, đã sửa), bịa kb_key dạng `<phụ tinh>.<cung>`, một lần dùng chữ "dữ kiện". Bài lưu nguyệt viết đủ bối cảnh + 12 tháng + tổng kết, nêu đúng tháng trùng tiểu hạn và đại hạn, Lưu Tứ Hóa đúng cung. Bài chuyên đề luận theo câu hỏi chủ đề, có đoạn giai đoạn hiện tại.
