# 013 — Nguồn có cấu trúc cho rule cách cục (`sources`)

- Trạng thái: **đã áp dụng** (2026-12-18), theo plan `docs/superpowers/plans/2026-12-18-rule-ground-truth.md` (người dùng duyệt plan 2026-12-18)

## Bối cảnh
Trước đây nguồn của rule chỉ nằm trong chữ của `definition` ("tr.149", "theo thông lệ", "là diễn giải"). Không kiểm được bằng máy,
không phân biệt ý nào có trong sách, ý nào là thông lệ Việt, ý nào là suy ra. Tài liệu tham khảo ngày 17/12/2026 đề xuất schema có
`school`, `polarity`, `weight`, `breakers`, `sources`.

## Quyết định
- Chỉ thêm `sources`: danh sách bắt buộc, mỗi mục có `work` và trường riêng theo loại:

  | `work` | Nghĩa | Trường bắt buộc |
  |---|---|---|
  | `quanshu_vi` | bản dịch Toàn Thư (Vũ Tài Lục, `docs/books`, có bản quyền) | `loc: tr.N` hoặc `tr.N–M` |
  | `quanshu_zh` | Hán văn 全書 (`docs/classics`, public domain) | `quote_zh` (chép đúng ký tự corpus), `loc` (tiêu đề mục do `classics.find` trả) |
  | `convention` | thông lệ Tử Vi Việt hiện đại | `note` (vế nào là thông lệ); `ref` tùy chọn (URL, tên sách) |
  | `inference` | suy ra, không có câu sách | `note` |

- `rules.validate_sources` kiểm cấu trúc khi nạp rule. Trích dẫn Hán có thật trong corpus hay không do test kiểm
  (`test_chinese_quotes_exist_in_corpus`), để engine chạy được khi không kèm `docs/classics`.
- Giá trị `work` là định danh cấu trúc nên theo 012: `convention`, `inference` tiếng Anh; `quanshu_*` là tên riêng của sách.
- Không thêm `school` (E6 trong `docs/open-questions.md` chưa chốt đa trường phái), `polarity`, `weight` (chưa chỗ nào dùng),
  `breakers` (đã có `modifiers` với `effect: lower`).
- `definition` giữ nguyên: là lời giải thích cho người đọc rule, `sources` là bản máy đọc được.

## Chuyển đổi
`engine/tools/migrate_rule_sources.py` (chạy một lần, đã xóa) rút `tr.N` thành `quanshu_vi`, vế câu có "thông lệ"/"diễn giải" thành
`convention`/`inference`. Đây là heuristic: các đợt đối chiếu Hán văn (plan Task 7) rà lại từng mục và thêm `quanshu_zh`.

## Hệ quả
Sửa file rule làm đổi `rules_version`, cache luận giải cũ hết hiệu lực.
