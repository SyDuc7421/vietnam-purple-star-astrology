# 008 — Đắc tính chính tinh theo Tử Vi Đẩu Số Toàn Thư (P19)

- Trạng thái: **đã chốt** · 2026-10-23

## Bối cảnh
Engine lấy đắc tính chính tinh từ bảng lasotuvi, đã khớp lá số tuvidaiviet (docs/decisions/005, 007). Đợt review nội dung đối chiếu bảng này với danh sách miếu/vượng/bình/hãm ở phần phú từng sao trong Tử Vi Đẩu Số Toàn Thư (Vũ Tài Lục dịch, part-02): 35 ô lệch bậc (tốt M,V · giữa Đ,B · hãm H) trên 14 chính tinh. Phần lớn lệch giữa tốt và giữa; ảnh hưởng luận giải nhiều nhất là ô lệch qua ranh giới hãm, vì chọn đoạn KB nhóm `ham` và đổi giọng luận.

Sách không đủ làm chuẩn toàn bộ: không có lá số mẫu; khoảng 26 ô không nêu; vài dòng lỗi chuyển mã hoặc tự mâu thuẫn; gần như không có bậc "đắc".

## Quyết định
Giữ bảng lasotuvi/tuvidaiviet làm nền. Chỉ đè các ô sách nói rõ và lệch ở ranh giới hãm (`BRIGHTNESS_BOOK` trong `engine/src/tuvi_engine/stars.py`, ưu tiên trên bảng lasotuvi):

| Sao | Cung | tuvidaiviet | Theo sách | Nguồn |
|---|---|---|---|---|
| Tham Lang | Tý, Ngọ | hãm | vượng | tr. 32 "vượng địa Tí, Ngọ" (danh sách hãm ghi "Tí" lần nữa — đọc là Tị, lỗi chuyển mã) |
| Vũ Khúc | Tỵ, Hợi | hãm | bình | tr. 27 "bình thường Tị Hợi" |
| Thiên Cơ | Sửu, Mùi | đắc | hãm | tr. 24, lời giải bài ca Ngọc Thiềm: "hãm địa là Sửu, Mùi" |
| Thiên Cơ | Hợi | hãm | bình | tr. 24: "Bình thường Tị Hợi" |

**Không đổi:**
- (Đã thay bằng quyết định 2026-12-19 ở cuối file.) Thất Sát ở Mão, Dậu (engine hãm, phú ghi "vô hãm"): sách tự mâu thuẫn — lời chú cùng trang nói Trần Đoàn có nêu hãm địa. Giữ engine.
- Các ô lệch giữa tốt và giữa (vd Tử Vi Tý: sách vượng, engine bình; Thiên Phủ Thân: sách bình, engine miếu; Liêm Trinh Thìn Tuất: sách bình, engine miếu).
- Ô sách không nêu.
- Đắc tính phụ tinh (sách có bảng riêng cho Văn Xương, Văn Khúc, Đà La… — chưa đối chiếu).

## Hệ quả
- Golden test vẫn so với tuvidaiviet, riêng đắc tính các ô trong `BRIGHTNESS_BOOK` lấy theo bảng này (`tests/test_golden.py`). Bộ golden có đủ 7 ô (18 lần xuất hiện). `tests/test_chart.py::test_dac_tinh_theo_sach` kiểm bảng có hiệu lực.
- KB, rule, câu phú không đổi nội dung; entry KB được chọn theo đắc tính mới (vd Tham Lang Tý Ngọ dùng nhóm `mieu_vuong`).
- Vũ Khúc không còn ô hãm nào (Tỵ, Hợi thành bình) → bỏ 12 entry `vu_khuc.*.ham`, thêm `vu_khuc` vào `KHONG_HAM`. `tests/test_kb.py::test_khong_ham_dung_voi_engine` kiểm hai chiều trên lá số thật để lần sau đổi bảng đắc tính không sót.

## Mở rộng (2026-10-23): theo sách mọi ô sách nêu rõ, trừ Thất Sát
Người dùng chốt: khi engine và sách lệch nhau, sách là chuẩn. `BRIGHTNESS_BOOK` thêm 26 ô lệch giữa tốt và giữa (tổng 33 ô):

| Sao | Ô đổi | Nguồn |
|---|---|---|
| Tử Vi | Tý, Sửu, Mùi, Hợi → vượng | tr. 21 |
| Thiên Cơ | Tý, Ngọ → miếu; Thìn, Tuất, Tỵ → bình | tr. 24 |
| Thiên Đồng | Tỵ, Hợi → miếu | tr. 28 |
| Liêm Trinh | Tý, Ngọ, Thìn, Tuất → bình | tr. 29 |
| Thiên Phủ | Sửu, Mùi → miếu; Mão → vượng; Thân → bình | tr. 30 |
| Thái Âm | Sửu → vượng | tr. 31 |
| Cự Môn | Thân → miếu; Hợi → vượng | tr. 34 |
| Thiên Lương | Sửu, Mùi → vượng | tr. 37 |
| Phá Quân | Thìn, Tuất → vượng | tr. 40 |

Thất Sát vẫn giữ engine (lý do ở trên). Một bảng đắc tính tham khảo người dùng cung cấp (rule-2, không lưu trong repo) không dùng: 26 ô trái danh sách của chính sách.

Hệ quả: Cự Môn, Thiên Lương, Phá Quân không còn ô đắc/bình → bỏ 36 entry `*.dac_binh`; KB của 9 sao viết lại theo nhóm mới (sao đồng cung đổi nhóm). `test_khong_ham_dung_voi_engine` được thay bằng `test_du_star_palace_star_general_palace`: KB star_palace có đúng các nhóm đắc tính xuất hiện trên lá số thật. Câu phú `liem_tuong_mieu` đổi điều kiện (Liêm Trinh miếu ở Dần, Thân, Thiên Tướng hội ở tam phương) vì Liêm Tướng đồng cung Tý Ngọ nay là bình.

## Đính chính (2026-10-24): Liêm Trinh ở Tý, Ngọ là miếu
Câu tr. 29 "miếu địa Dần Thân, Tí Ngọ bình thường Thìn, Tuất, Sửu, Mùi hãm địa Tị, Hợi, Dậu, Mão" viết cùng kiểu với câu Thất Sát tr. 39 ("miếu địa Dần, Thân, Tí, Ngọ bình thường …"): từ chỉ bậc đứng trước danh sách, nên Tý, Ngọ thuộc nhóm miếu (4 miếu · 4 bình · 4 hãm). Câu "Liêm Trinh nhập miếu hội tướng quân" cũng chỉ Liêm Tướng đồng cung, mà Liêm Tướng chỉ đồng cung ở Tý, Ngọ. Bản trên đọc nhầm Tý, Ngọ thành bình.

- `BRIGHTNESS_BOOK["liem_trinh"]` bỏ Tý, Ngọ (lasotuvi vượng, cùng bậc tốt với sách) → tổng 31 ô chính tinh.
- KB Liêm Trinh: nội dung cùng Thiên Tướng (Tý, Ngọ) chuyển từ `*.dac_binh` sang `*.mieu_vuong` (Mệnh, Điền Trạch, Phụ Mẫu, Quan Lộc, Tài Bạch, Thiên Di, Nô Bộc).
- Câu phú `liem_tuong_mieu`: gloss nhận cả Tý, Ngọ; test Liêm Tướng đồng cung ở Tý đổi thành khớp.

## Mở rộng (2026-12-19): Thất Sát theo bản Hán văn
Bản dịch Việt tự mâu thuẫn về Thất Sát (tr. 39), còn bản Hán văn thống nhất: 「七杀 庙辰戌丑未寅申 旺子午卯酉 平巳亥 无陷」 (quyển 3, 论诸星同垣…), 「卯酉宫旺地，与武曲同度」 (quyển 2, 一 命宫). Người dùng giao tự quyết, chọn theo đề xuất ở `docs/open-questions.md` E9.

- `BRIGHTNESS_BOOK["that_sat"]`: Mão Dậu vượng, Thìn Tuất Sửu Mùi miếu, Tỵ Hợi bình. Dần Thân Tý Ngọ giữ nguyên (đã sáng).
- Thất Sát không còn ô hãm: bỏ 12 entry `that_sat.*.ham`; `dac_binh` chỉ còn Tỵ, Hợi (cùng Tử Vi), các cung khác vào `mieu_vuong`; 24 entry viết lại.
- Rule `that_sat_quan_loc` khớp 4,3% → 7,0% lá; `quan_tu_tai_da` 7,1% → 6,7%.
- Tổ hợp viết cho "Thất Sát hãm": ở Phúc Đức và Tử Tức đọc là Tỵ, Hợi (bậc thấp nhất, diễn giải); ở Tật Ách bỏ điều kiện hãm vì câu gốc không đòi.
- Chỗ chưa khớp: quyển 1 và quyển 2 vẫn có vài câu nói "Thất Sát ở hãm địa" mà không nêu cung nào.

**Các ô khác lệch Hán văn vẫn giữ** (E8, E10–E14): bảng hiện tại theo bản dịch, và Hán văn tự mâu thuẫn ở nhiều ô. Đáng chú ý nhất là Phá Quân ở Dần, Thân, Tỵ, Hợi: engine hãm theo bản dịch tr. 40, Hán văn chỉ hãm Mão, Dậu. Danh sách từng ô: `docs/research/2026-12-18-bang-tinh-han-van.md`.
