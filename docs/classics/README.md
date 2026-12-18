# Hán văn cổ thư (public domain)

Văn bản gốc dùng làm ground truth cho câu phú (`kb/verses/*.yaml`, trường `zh`) và rule
(`sources`, mục `quanshu_zh`). Tra bằng `tuvi_engine.classics.find(quote)`; test đòi mọi trích
dẫn Hán phải có trong đây.

## 紫微斗數全書 (Tử Vi Đẩu Số Toàn Thư)

Tương truyền Trần Đoàn (希夷) truyền, 羅洪先 (La Hồng Tiên, đời Minh) viết tựa năm 嘉靖庚戌 (1550).
Văn bản cổ, không còn bản quyền.

| File | Trang Wikisource | revid | Ngày tải | Ghi chú |
|---|---|---|---|---|
| `quanshu/juan1.txt` | 紫微斗數全書/卷一 | 13706661 | 2026-12-18 | phồn thể nửa đầu (太微賦, 形性賦, 星垣論, 諸星問答論…), giản thể từ khoảng mục 十二宫诸星得地合格诀 |
| `quanshu/juan2.txt` | 紫微斗數全書/卷二 | 1963110 | 2026-12-18 | **giản thể**; an sao, phú các cung |
| `quanshu/juan3.txt` | 紫微斗數全書/卷三 | 2268626 | 2026-12-18 | **giản thể** |

Wikisource chưa có 卷四. Câu phú không thấy trong 卷一–三 ghi `han_missing`, không bịa dòng Hán.

Đã bỏ template, link, thẻ wiki; tiêu đề mục thành dòng `## …`. Không sửa chữ nào (kể cả lỗi gõ
hiển nhiên như 臣商 thay 巨商 ở 卷三, 丙戍 thay 丙戌 ở 卷一), không đổi giản thể sang phồn thể: trích dẫn phải chép đúng ký tự của file (`find` chỉ bỏ dấu câu và khoảng trắng).

Tải lại đúng bản này:

```bash
cd engine
uv run python tools/fetch_classics.py ../docs/classics/quanshu \
  --revid 卷一=13706661 --revid 卷二=1963110 --revid 卷三=2268626
```

Bỏ `--revid` để lấy bản mới nhất; khi đó cập nhật bảng trên và chạy lại `uv run pytest`.
