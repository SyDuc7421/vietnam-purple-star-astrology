# Knowledge base (SPEC §7.1)

Nội dung tra theo key, dùng cho panel giải thích cung và (M5) prompt luận giải AI. Engine đọc thư mục này (`engine/src/tuvi_engine/kb.py`, đổi đường dẫn bằng `TUVI_KB_DIR`); `kb_version` = hash toàn bộ nội dung.

| Thư mục | Key | Số entry |
|---|---|---|
| `star_palace/<sao>/<cung>.<nhóm>.md` | `<sao>.<cung>.<nhóm>` — nhóm: `mieu_vuong` (M, V) · `dac_binh` (Đ, B) · `ham` (H) | 14 chính tinh × 12 cung × các nhóm đắc tính sao đó thực có trên lá số (kiểm bởi `test_du_star_palace_star_general_palace`) = 432 |
| `star_general/<sao>.md` | `star.<sao>` | 97 |
| `palace/<cung>.md` | `palace.<cung>` | 12 |
| `patterns/<id>[.<ghi chú>].md` | `pattern.<id>`, `pattern.<id>.<ghi chú>` (ghi chú = `note_key` của modifier trong rule) | 88 + 296 |
| `transformations/<hóa>.<cung>.md` | `hoa_<loc\|quyen\|khoa\|ky>.<cung>` | 4 × 12 = 48 |
| `periods/decade.<cung>.md`, `periods/minor_limit.<cung>.md`, `periods/guide.md` | `decade.<cung>`, `minor_limit.<cung>`, `period.guide` | 12 + 12 + 1 |
| `periods/period_star.<sao>.md` | `period_star.<sao>`: sao vào đại, tiểu hạn theo các bài "nhập hạn ca" (tr.96–106); vào context `current_decade`, `yearly` | 28 |
| `careers/<sao>.md` | `career.<sao>`: nghề hợp theo chính tinh trong tam hợp Mệnh–Tài–Quan (thông lệ, chỉ vào context `palace.quan_loc`) | 14 |
| `body/<sao>.md` | `body.<sao>`: vùng cơ thể theo sao ở Tật Ách, ngũ hành Đông y (thông lệ, chỉ vào context `palace.tat_ach`) | 37 |
| `combos/<sao chủ\|chung>/<id>.<cung>.md` | `combo.<id>.<cung>`: tổ hợp sao tại một cung (vd Thái Dương gặp Thiên Hình, Hóa Kỵ ở Phụ Mẫu); thư mục `chung` cho câu sách không gắn với chính tinh nào. Front-matter thêm `scope` (cung), `when` (DSL của rule), `tests` (dương/âm, như `phu/`); `when`, `tests` không trả qua API. Nội dung: **Tính chất** · **Biểu hiện** (cụ thể trong chủ đề cung) · **Cần lưu ý**. Vào context `overview`, `palace.<cung>` khi khớp tại cung trọng tâm hoặc các cung tam phương, thêm cung Thân ở `overview` (`engine/src/tuvi_engine/combos.py`). Kình Dương, Đà La không bao giờ có một sao trong cung mà sao kia ở tam phương: điều kiện Kình Đà dùng đồng cung hoặc cả hai cùng chiếu về | 468 |
| `base/menh_cuc.<quan hệ>.md`, `base/life_ruler.<sao>.md`, `base/body_ruler.<sao>.md` | `base.menh_cuc.<cuc_sinh_menh\|menh_sinh_cuc\|cuc_khac_menh\|menh_khac_cuc\|binh_hoa>`, `base.life_ruler.<sao>`, `base.body_ruler.<sao>`: tầng nền bản mệnh (sinh khắc hành nạp âm với hành Cục, Mệnh chủ, Thân chủ theo docs/decisions/001), theo fact `destiny_base`; chỉ vào context `overview` | 5 + 7 + 6 |
| `glossary.yaml` | thuật ngữ: `id`, `kind`, `label`, `aliases`, `gloss`, `forbidden_literal` | 209 |
| `verses/*.yaml` | câu phú cổ thư (mục "Cổ thư luận"): `id`, `text`, `source`, `scope`, `when`, `gloss` — xem dưới | 70 |

`star.` / `palace.` có tiền tố vì `phuc_duc` vừa là sao vừa là cung.

## Định dạng entry

```markdown
---
key: that_sat.menh.mieu_vuong
version: 1
status: draft            # draft | agent_reviewed | expert_reviewed
sources: ['…']
---
**Tính chất:** …

**Thuận lợi:** …

**Cần lưu ý:** …
```

Trường tùy chọn `book_notes` (danh sách `'tr.N: …'`): ý gốc của sách mà nội dung đã nói giảm hoặc lược theo mục "Lời khuyên" (tù tội, chết, tàn tật, khắc, câu nặng về nữ mệnh…). Sách là nguồn gốc nên giữ lại để chuyên gia duyệt và tra cứu; diễn ý ngắn, không chép lời dịch. Trường này **không** trả qua API (`kb.PRIVATE`), không đưa vào context luận giải, không hiện trên UI.

Sửa nội dung: sửa file, tăng `version`, đổi `status` khi đã duyệt, ghi nguồn tham khảo vào `sources`. Không chép nguyên văn sách/web có bản quyền.

## Quy tắc ngôn ngữ (SPEC §1.3, §7.5) — kiểm bởi `engine/tests/test_kb.py`

- Tên sao, cung, cách cục giữ nguyên Hán Việt đúng `label` trong glossary; không dịch nghĩa đen (cụm trong `forbidden_literal` bị cấm).
- Không có chữ Hán trong nội dung.
- Giọng văn tham khảo: không phán định mệnh tuyệt đối, không hù dọa.

### Lời khuyên

Được khuyên, miễn là gắn với xu hướng của sao/cung (có căn cứ trong sách hoặc thông lệ) và viết giọng gợi ý ("có thể", "nên để ý"), không ép. UI ghi rõ đây là gợi ý tham khảo.
- Sức khỏe: sao hoặc sách có nhắc thể trạng, vùng cơ thể thì được nhắc để ý và đi khám khi có dấu hiệu. Không chẩn đoán ("sẽ bị…"), không nêu thuốc.
- Tiền bạc: được nhắc cẩn trọng khi bảo lãnh, cho vay, giữ khoản dự phòng, xem kỹ giấy tờ. Không nêu con số, sản phẩm, thời điểm mua bán.
- Pháp lý: được nhắc tìm hiểu kỹ trước khi ký kết.

Không được: tiên đoán chết chóc, tuổi thọ, tai nạn nguy hiểm tính mạng; nêu bệnh hiểm nghèo; khuyên quyết định lớn thay người xem (ly hôn, chia tay, kiện, bỏ việc, mua bán tài sản lớn). Kiểm bởi `test_khong_sinh_menh_va_quyet_dinh_lon`.

## Câu phú cổ thư (`verses/`)

Câu phú trích từ Tử Vi Đẩu Số Toàn Thư, khớp với lá số theo `when` (DSL của rule, xét tại cung `scope`). Có test dương/âm trong file (`engine/tests/test_verses.py`). Context `overview` và `palace.<cung>` trả mọi câu khớp. Model chọn các câu sát với lá số và viết lời giải gắn với lá số; nguyên văn câu luôn lấy từ file này, model không tự sinh.

- `text` chỉ chép nguyên văn câu Hán Việt (cổ văn), sửa lỗi dấu do chuyển mã. Sửa phụ âm hoặc thứ tự chữ chỉ khi chữ đúng có ở chỗ khác trong sách (vd "trạch trung ẩn ngọc" → "thạch trung ẩn ngọc" theo tr. 123, "triết quế" → "chiết quế" theo tr. 159). Không chép lời dịch, bình chú của bản Vũ Tài Lục.
- `gloss` tự biên soạn: dùng làm gợi ý nghĩa cho model và làm lời giải khi fallback.
- Mỗi câu có đúng một trong hai trường riêng (không trả qua API, `kb.PRIVATE`): `zh` là dòng Hán gốc chép đúng ký tự trong `docs/classics/quanshu/` (test kiểm bằng `classics.find`), hoặc `zh_missing` ghi lý do không tìm thấy (vd câu ở 卷四, Wikisource chưa có).
- Không đưa câu nặng lời (chết chóc, tù tội, dâm…), câu mà bản chuyển mã lỗi không đọc chắc được, và câu chỉ đúng theo can năm sinh hay giới tính (DSL chưa có điều kiện này). Bài quyết bốn câu thì giữ nguyên, gloss ghi rõ tuổi mà sách cho là hợp.

## Trạng thái hiện tại

Toàn bộ 1.564 entry Markdown là **bản nháp do AI viết, chưa duyệt** (`status: draft`). Danh sách sách tham khảo và người duyệt: `docs/open-questions.md` K1, K2.

432 entry `star_palace` (version 2–3) viết lại theo từng sao × cung: đọc đoạn sao (part-02), bài ca Mệnh (part-04) và đoạn "Có sao X…" trong phần luận 12 cung (part-04, part-05) của Tử Vi Đẩu Số Toàn Thư; nhóm đắc tính khớp sao đồng cung cố định của engine; mỗi lô được một agent đối chiếu lại với sách. `sources` ghi trang sách và "phần còn lại theo thông lệ" cho câu suy diễn. `engine/tests/test_kb.py` kiểm phần "Cần lưu ý" không chép giữa các cung của cùng một sao.

`careers/` và `body/` lấy từ thông lệ Tử Vi hiện đại, không phải lời sách (sách tr.58 còn ghi không có sao Thiên Y). Tài liệu tham chiếu người dùng cung cấp (rule-1, không lưu trong repo) chỉ dùng phần ánh xạ sao → nghề, sao → vùng cơ thể; bỏ các câu phú trong đó vì không có trong sách, bỏ tên bệnh nặng và mức cảnh báo cao (trái mục "Lời khuyên").

`transformations/`, `periods/`, `palace/`, `star_general/` viết lại theo sách (tr.20–106) ngày 2026-10-23: câu có trong sách ghi "sách cho…" kèm trang trong `sources`, phần suy diễn ghi "theo thông lệ"; sao sách không có lời giải ghi rõ "theo thông lệ Tử Vi Việt". Câu nặng của sách giữ trong `book_notes`.
