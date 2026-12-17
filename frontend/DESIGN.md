# DESIGN — Tử Vi (`purple-star-astrology`)

> Status: Draft v0.1 · 2026-10-20 · Đi kèm `SPEC.md` §3
> Phong cách: **Việt cổ / cung đình**: giấy dó, sơn then, đỏ son, kim nhũ; hoa văn trống đồng, hồi văn, mây cuộn, sen.

---

## 1. Base theme

**Base: tweakcn "Elegant Luxury"** (preset có sẵn của tweakcn), sau đó override token theo §3.

```bash
npx shadcn@latest add https://tweakcn.com/r/themes/elegant-luxury.json
```
Route `/r/themes/<id>` của tweakcn nhận cả id preset có sẵn (xem `app/r/themes/[id]/route.ts` trong repo `jnsahaj/tweakcn`). Sau khi add, **thay toàn bộ biến màu và font bằng §3 và §4**.

### Vì sao chọn theme này
Trang Community của tweakcn render bằng JavaScript nên không duyệt được từ môi trường làm việc này. Vì vậy mình so sánh 42 preset trong source tweakcn và lấy 9 theme tông ấm/cổ điển ra so:

| Theme | Light primary / nền | Dark nền / primary | Hợp phong cách? |
|---|---|---|---|
| **Elegant Luxury** | `#9b2c2c` đỏ son / `#faf7f5` ngà | `#1c1917` / `#b91c1c` | **Khớp nhất**: đỏ son, vàng kem (`#fdf2d6`, `#fef3c7`), dark gần sơn then |
| Vintage Paper | `#a67c52` nâu / `#f5f1e6` giấy | `#2d2621` / `#c0a080` | Nền giấy đẹp, nhưng primary nâu, thiếu đỏ son |
| Solar Dusk | `#B45309` hổ phách / `#FDFBF7` | `#1C1917` / `#F97316` | Cam quá hiện đại |
| Mocha Mousse | `#A37764` / `#F1F0E5` | `#2d2521` / `#C39E88` | Nhạt, thiếu điểm nhấn |
| Claude | `#c96442` / `#faf9f5` | `#262624` / `#d97757` | Cam đất, không cung đình |
| Kodama Grove | `#8d9d4f` lục / `#e4d7b0` | `#3a3529` / `#8a9f7b` | Hợp hành Mộc, sai tông chủ đạo |
| Caffeine, Amber Minimal, Sunset Horizon | — | — | Quá tối giản hoặc quá rực |

→ Lấy **Elegant Luxury** làm khung, rồi mượn ý **nền giấy ấm của Vintage Paper**.

### Hai vấn đề của theme gốc (đã đo, phải sửa)
1. **Font không hỗ trợ tiếng Việt.** Theo `metadata.json` của Fontsource, cả `Poppins` lẫn `Libre Baskerville` đều **không có subset `vietnamese`**, nên phải thay (xem §4).
2. **Dark primary thiếu contrast.** `#b91c1c` trên nền `#1c1917` chỉ đạt khoảng 2.9:1, dưới ngưỡng 3:1 cho viền focus và UI. Đã thay bằng `#c8322b` (xem §3.3).

---

## 2. Nguyên tắc

1. **Chữ trước, hoa văn sau.** Hoa văn chỉ làm khung và nền, opacity thấp, không đè lên chữ.
2. **Một điểm nhấn đỏ son mỗi vùng màn hình.** Son dùng cho cung đang chọn, ấn Tuần/Triệt và nút thường; CTA chính là nút vàng (§6). Không dùng lan tràn.
3. **Kim nhũ là chất liệu, không phải màu chữ thân bài.** Vàng chủ yếu dành cho viền, hoa văn và tiêu đề lớn.
4. **Light = giấy dó, Dark = sơn mài.** Hai mode là hai chất liệu, không đơn giản là đảo màu.
5. **Tiếng Việt chuẩn.** Mọi font phải có subset `vietnamese`. Thuật ngữ Hán Việt giữ nguyên (SPEC §1.3). Chữ Hán chỉ dùng làm hoa văn, có `aria-hidden`.

---

## 3. Color tokens

### 3.1 Bảng chất liệu (brand tokens)
| Token | Light | Dark | Ý nghĩa |
|---|---|---|---|
| `--paper` | `#f7f1e3` | `#16110f` | nền chính (giấy dó / sơn then) |
| `--paper-raised` | `#fbf7ee` | `#221a16` | card, ô cung |
| `--ink` | `#1f1a17` | `#f3e9d2` | chữ chính (mực / ngà) |
| `--ink-soft` | `#5c4f43` | `#b9a990` | chữ phụ |
| `--cinnabar` | `#9b2c2c` | `#c8322b` | đỏ son: primary |
| `--cinnabar-text` | `#9b2c2c` | `#e8695c` | đỏ son khi dùng làm **chữ/link** |
| `--gilt` | `#b8893b` | `#c9a24a` | kim nhũ: hoa văn, viền (không dùng cho chữ nhỏ) |
| `--gilt-text` | `#8a6116` | `#d4ad55` | vàng khi dùng làm chữ |
| `--wood` | `#d9c49a` | `#4a3a2a` | đường kẻ, border |
| `--jade` | `#2f6b3a` | `#86c493` | trạng thái thành công |

### 3.2 Ngũ hành (màu chữ sao)
| Hành | Light | Dark |
|---|---|---|
| Kim | `#59636b` | `#d6d3cc` |
| Mộc | `#2f6b3a` | `#86c493` |
| Thủy | `#1f3a5f` | `#93b8e6` |
| Hỏa | `#b42318` | `#f2786d` |
| Thổ | `#8a5a12` | `#e3b65e` |

Không chỉ dựa vào màu: khi hover hoặc focus vào sao thì tooltip hiện tên hành.

### 3.3 Contrast đã đo (WCAG 2.1)
| Cặp | Light | Dark |
|---|---|---|
| ink / paper | 15.30 | 15.52 |
| ink / paper-raised | 16.12 | 14.17 |
| ink-soft / paper | 7.02 | 8.15 |
| chữ trên nút cinnabar | 7.11 | 5.02 |
| cinnabar / paper (UI, ring) | 6.68 | 3.52 |
| cinnabar-text / paper | 6.68 | 5.89 |
| gilt-text / paper | 4.90 | 8.84 |
| 5 màu ngũ hành / paper | 5.25 – 10.20 | 6.85 – 12.53 |
| 5 màu ngũ hành / paper-raised | 5.53 – 10.74 | 6.26 – 11.45 |

Tất cả cặp chữ đều ≥ 4.5 (AA). Riêng `cinnabar` dark chỉ đạt 3.52 nên **chỉ dùng cho nền nút, viền và ring**; khi làm chữ thì dùng `--cinnabar-text`.

### 3.4 shadcn variables
```css
:root {
  /* brand */
  --paper: #f7f1e3; --paper-raised: #fbf7ee; --ink: #1f1a17; --ink-soft: #5c4f43;
  --cinnabar: #9b2c2c; --cinnabar-text: #9b2c2c; --gilt: #b8893b; --gilt-text: #8a6116;
  --wood: #d9c49a; --jade: #2f6b3a;
  --el-kim: #59636b; --el-moc: #2f6b3a; --el-thuy: #1f3a5f; --el-hoa: #b42318; --el-tho: #8a5a12;

  /* shadcn */
  --background: var(--paper);          --foreground: var(--ink);
  --card: var(--paper-raised);         --card-foreground: var(--ink);
  --popover: var(--paper-raised);      --popover-foreground: var(--ink);
  --primary: var(--cinnabar);          --primary-foreground: #fff8e7;
  --secondary: #f3e3b8;                --secondary-foreground: #6b4a0a;
  --muted: #efe6d4;                    --muted-foreground: var(--ink-soft);
  --accent: #f6e7c1;                   --accent-foreground: #7f1d1d;
  --destructive: #991b1b;              --destructive-foreground: #ffffff;
  --border: var(--wood);               --input: var(--wood);
  --ring: var(--cinnabar);
  --chart-1: var(--el-kim); --chart-2: var(--el-moc); --chart-3: var(--el-thuy);
  --chart-4: var(--el-hoa); --chart-5: var(--el-tho);
  --radius: 0.25rem;
  --shadow-color: hsl(20 40% 18%);
  --font-sans: "Be Vietnam Pro", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Playfair Display", ui-serif, Georgia, serif;
  --font-reading: "Literata", ui-serif, Georgia, serif;
}

.dark {
  --paper: #16110f; --paper-raised: #221a16; --ink: #f3e9d2; --ink-soft: #b9a990;
  --cinnabar: #c8322b; --cinnabar-text: #e8695c; --gilt: #c9a24a; --gilt-text: #d4ad55;
  --wood: #4a3a2a; --jade: #86c493;
  --el-kim: #d6d3cc; --el-moc: #86c493; --el-thuy: #93b8e6; --el-hoa: #f2786d; --el-tho: #e3b65e;

  --secondary: #3a2a1a;  --secondary-foreground: #e9c97a;
  --muted: #1f1915;      --muted-foreground: var(--ink-soft);
  --accent: #4a2a12;     --accent-foreground: #f6d58a;
  --destructive: #b91c1c;
  --shadow-color: hsl(0 0% 3%);
}
```
> Các biến shadcn còn lại (`--background`, `--card`…) tham chiếu brand token nên tự đổi theo `.dark`. Toggle theme dùng class `.dark`, mặc định theo `prefers-color-scheme`.

---

## 4. Typography

### 4.1 Font (đã kiểm tra subset `vietnamese` qua `metadata.json` của Fontsource)
| Vai trò | Font | Subset vietnamese | Dùng ở |
|---|---|---|---|
| Display / tiêu đề | **Playfair Display** (400–900) | ✓ | H1–H3, tên cung trên bàn lá số, tiêu đề section luận giải |
| UI / bàn lá số | **Be Vietnam Pro** (100–900) | ✓ | form, nút, tên sao, Thiên bàn, chữ nhỏ |
| Đọc dài | **Literata** (200–900) | ✓ | thân bài luận giải AI, KB |

Đã loại vì **không có** subset vietnamese: Poppins, Libre Baskerville (hai font gốc của theme).
Các phương án dự phòng có subset vietnamese: Cormorant Garamond, EB Garamond, Noto Serif, Lora, Merriweather, Source Serif 4, Spectral, Alegreya, Inter, Noto Sans.

Load bằng `next/font/google` với `subsets: ["latin", "vietnamese"]`, `display: "swap"`.

### 4.2 Type scale
| Token | Size / line-height | Font | Ghi chú |
|---|---|---|---|
| `display` | 48/56 | Playfair 700 | hero |
| `h1` | 36/44 | Playfair 700 | |
| `h2` | 28/36 | Playfair 600 | tiêu đề section |
| `h3` | 22/30 | Playfair 600 | |
| `body` | 16/26 | Literata 400 | đọc dài |
| `ui` | 15/22 | Be Vietnam Pro 400/500 | |
| `star-major` | 15/18 | Be Vietnam Pro 700, uppercase | chính tinh trong ô cung |
| `star-minor` | 12/16 | Be Vietnam Pro 400 | phụ tinh |
| `caption` | 12/16 | Be Vietnam Pro 500 | can chi, hạn |

### 4.3 Chuỗi kiểm thử dấu
Mỗi lần đổi font, render chuỗi dưới đây ở mọi weight đang dùng, light và dark, để soát dấu chồng bị cắt hoặc dính:
```
Tử Vi Đẩu Số · Thiên Phủ · Liêm Trinh · Thất Sát · Phá Quân · Tham Lang · Cự Môn
Ặ Ẳ Ẵ Ấ Ầ Ẩ Ẫ Ậ Ế Ề Ể Ễ Ệ Ố Ồ Ổ Ỗ Ộ Ớ Ờ Ở Ỡ Ợ Ứ Ừ Ử Ữ Ự Ỷ Ỹ Ỵ — ặẳẵấầẩẫậếềểễệốồổỗộớờởỡợứừửữựỷỹỵ
```

---

## 5. Ornament system

Tất cả là asset **tự vẽ**, có `aria-hidden="true"`, đặt ở `frontend/public/assets/` kèm `ATTRIBUTION.md`. Hiện vật thật chỉ dùng làm tham khảo; không dùng file của tuvidaiviet.com hay site khác.

SVG có màu fix cứng (con giáp, trống đồng) được dùng làm **CSS `mask-image`**, màu lấy từ `bg-*` (`--ink`, `--gilt`) nên tự đổi theo light/dark.

| Component | Mô tả | Màu / opacity | Dùng ở | Asset (`public/assets/`) |
|---|---|---|---|---|
| `<HoiVanBorder>` | viền hồi văn gấp khúc vuông, lặp theo cạnh (SVG pattern) | `--gilt`, 100% | card nổi bật | _chưa có_ |
| `<CloudCorner>` | mây cuộn cung đình đặt ở góc, có 4 hướng | `--gilt`, 70% | hero | _chưa có_ |
| `<DrumWatermark>` ✓ | mặt trống đồng: mặt trời nhiều cánh, vành đồng tâm, chim Lạc | `--gilt`, 8–12% | nền Thiên bàn, hero | `trong-dong-mask.svg` (sinh từ `trong_dong_dong_son.svg`) |
| `<DrumSpinner>` | vành ngoài trống đồng xoay chậm | `--gilt` | loading | dùng lại `trong-dong-mask.svg` |
| `<LotusDivider>` | đài sen ở giữa, hai bên là nét mảnh | `--gilt` | ngăn section luận giải | _chưa có_ |
| `<LotusBullet>` | sen nhỏ 10px | `--cinnabar` | bullet | _chưa có_ |
| `<SealBadge>` | ấn triện vuông đỏ son, chữ trắng ngà | nền `--cinnabar` | Tuần, Triệt | _chưa có_ |
| `<ZodiacMark branch>` ✓ | 12 con giáp dạng silhouette | `--ink`, 6–8% | watermark trong ô cung | `animals/*.svg` (213×296) |
| `<BranchGlyph>` | chữ Hán địa chi (子丑寅…) | `--gilt`, 30% | góc ô cung, chỉ trang trí | _chưa có_ |

**Nền & khung (dùng trực tiếp, không qua mask):**
| Asset | Kích thước | Dùng ở |
|---|---|---|
| `board-mask.svg` | 1024×1356 (≈ 3:4) | khung ngoài bàn lá số |
| `card-mask.svg` | 237×320 | nền một ô cung |
| `profile-bg.svg` | 486×652 (= 2×2 ô) | nền Thiên bàn (hoa góc + watermark 大越, chỉ trang trí) |
| `hero-bg.svg` | 1440×370 | nền hero `/` |
| `feature-bg.svg` | 1440×800 | nền section |
| `button-bg.svg` | 213×56 | nút CTA chính (`Button variant="gilded" size="cta"`) |
| `stars/*.avif` | 240×240 | minh họa 14 chính tinh (panel cung, KB) |

Quy tắc:
- Stroke 1–1.5px ở kích thước hiển thị; hoa văn dưới 12px thì bỏ chi tiết.
- Watermark không bao giờ vượt 12% opacity khi nằm dưới chữ.
- Mobile < 640px: ẩn `CloudCorner` và `BranchGlyph`, viền hồi văn mỏng lại.

---

## 6. Components (shadcn mapping)

| shadcn | Biến thể / tuỳ chỉnh |
|---|---|
| `Button` | **CTA chính**: `variant="gilded" size="cta"`, nền `button-bg.svg` (vàng), chữ `#5c3d0a` cố định cả light/dark (≥ 7.9:1). `default` nền son, chữ ngà cho hành động thường; `outline` viền `--gilt`; `ghost` cho hành động phụ. Focus ring 2px `--ring` + offset 2px |
| `Card` | nền `--paper-raised`, border `--wood`; variant `ornate` có `HoiVanBorder` |
| `Input`, `Select` | cao 44px, bo tròn dạng viên thuốc (`rounded-full`), nền `--paper-raised`, border `--wood`; hover viền `--gilt`; focus và lỗi: viền + ring `--cinnabar` (ring 20%). Icon lucide 16px màu `--gilt-text` ở đầu mỗi ô. Dropdown và popover: `rounded-xl`, border `--wood`, mục đã chọn đánh dấu son. Select giờ sinh hiển thị "Tý (23:00–00:59)". Giới tính, nơi sinh (Bắc/Nam), mối quan hệ cũng dùng Select |
| `Calendar` (ngày sinh) | vẫn gõ tay dd/mm/yyyy; icon lịch ở đầu ô mở popover. Locale `vi`, thứ viết "T2…CN", dropdown tháng/năm dạng chip (Playfair, số lining) từ 1900 đến hôm nay, không chọn được ngày tương lai. Ô ngày tròn 36px: ngày chọn nền `--cinnabar`, hôm nay viền `--gilt`, Chủ nhật chữ `--cinnabar-text`, hàng thứ `--gilt-text`. Popover không có tiêu đề (chỉ `aria-label`); gõ ngày hợp lệ khi lịch đang mở thì lịch nhảy tới tháng đó |
| `Tabs` | chuyển "Bàn lá số / Danh sách cung" khi màn hình < 640px |
| `Accordion` | danh sách 12 cung (từ Mệnh đến Huynh Đệ) trong tab "Danh sách cung"; mỗi mục mở ra nội dung panel giải thích cung, đồng bộ với cung đang chọn trên board |
| `Tooltip` | tên hành, nghĩa ký hiệu M/V/Đ/B/H |
| `Badge` | cách cục (nền `--secondary`), trạng thái `disputed` |
| `Skeleton` | 12 ô cung lúc loading |
| `Sonner` | thông báo lỗi |

---

## 7. Bàn lá số

- **Canvas** tỉ lệ **3:4** (khung `board-mask.svg` 1024×1356), scale-to-fit container; lưới 4×4 ô đứng (mỗi ô theo `card-mask.svg` 237×320).
- **Khung**: `board-mask.svg` bao ngoài; nền ô cung là `card-mask.svg`.
- **Ô cung** (trên → dưới):
  1. Hàng đầu: can chi `caption` · TÊN CUNG `star-major` màu `--cinnabar-text` (thêm `‹Thân›` nếu Thân cư) · số đại hạn.
  2. Chính tinh: `star-major`, màu theo hành, đắc tính dạng `(M)` cỡ nhỏ.
  3. Hai cột: sao tốt (trái), sao xấu (phải), `star-minor`, màu theo hành; sao lưu niên in nghiêng, prefix `L.`.
  4. Hàng cuối: vòng Tràng Sinh · tiểu hạn.
  5. Watermark `ZodiacMark` ở giữa ô.
- **Thiên bàn** (ô 2×2 ở giữa): `profile-bg.svg` + `DrumWatermark` làm nền; họ tên `h3` Playfair; các dòng thông tin dạng `label: value` hai cột.
- **Tuần/Triệt**: `SealBadge` đặt trên đường biên giữa hai cung.
- **States**:
  - hover: nền ô sáng hơn 4%.
  - selected: viền son 2px kèm bóng `--shadow-color`.
  - tam phương của cung đang chọn: viền `--gilt` 1px, cùng đường nối chỉ vàng 1px (đường nối có thể tắt).
  - focus (bàn phím): như selected, có ring.
- **A11y**: mỗi ô là `button` với `aria-label` dạng "Cung Mệnh, Ngọ, Thất Sát miếu…"; di chuyển giữa các ô bằng phím mũi tên theo lưới.

---

## 8. Motion

| Hiệu ứng | Thời lượng / easing | Ghi chú |
|---|---|---|
| Mây trôi ở hero | 18–30s mỗi chiều, ease-in-out, qua lại ±24px | `Cloud`, mỗi đám lệch thời lượng và độ trễ |
| Drum spinner | 6s / vòng | `DrumLoader`: chờ lập lá số, chờ luận giải AI |
| Trống đồng hero lúc vào trang | hiện + xoay vào 1.6s `cubic-bezier(.2,.8,.2,1)`, rồi 180s / vòng | |
| Mở panel cung | 280ms `cubic-bezier(.2,.8,.2,1)` | "mở cuộn" |
| Section AI xuất hiện | fade + translateY 4px, 200ms | khi stream |

`@media (prefers-reduced-motion: reduce)`: tắt hết loop, các transition giảm còn ≤ 1 frame.

---

## 9. Layout & responsive

- Container tối đa 1200px, gutter 16px (mobile) / 24px (desktop).
- `/la-so`: một cột ở giữa trang, rộng tối đa 1024px (đúng canvas `board-mask`), từ trên xuống:
  1. Tiêu đề + nút "Lưu lá số".
  2. Dải **Tóm tắt nhanh** (Mệnh + chính tinh, Thân cư, Cục · Bản mệnh, Mệnh chủ · Thân chủ, Âm Dương, Cách cục).
  3. **Bàn lá số** scale-to-fit (ở 1024px chữ gốc ~16px).
  4. **Giải thích cung** đang chọn, ngay dưới bàn lá số; chọn cung khác thì nội dung đổi theo. Không dùng panel bên cạnh hay overlay.
  - **< 640px**: thêm tab "Bàn lá số / Danh sách cung". Tab bàn lá số có thể pinch-zoom; tab danh sách là `Accordion` 12 cung.
- Không có scroll ngang ở mọi breakpoint ≥ 320px.
- **Bản in / PDF** (nút "Xuất PDF" trên bàn lá số, hoặc Ctrl/Cmd+P): dùng hộp thoại in của trình duyệt, không có thư viện hay server dựng PDF. `print-report.tsx` dựng bản in lúc `beforeprint`: trang 1 bàn lá số (không vẽ đường tam phương), tóm tắt, luận giải AI đã mở trên trang, rồi 12 cung, mỗi cung bắt đầu trang mới. Luôn dùng màu sáng, lề 12mm, vừa A4 và Letter. Không tự gọi AI cho phần chưa mở.

---

## 10. Do / Don't

| Do | Don't |
|---|---|
| Hoa văn tự vẽ, có ghi nguồn cảm hứng | Lấy asset, logo, text của tuvidaiviet.com hay site khác |
| Giữ nguyên thuật ngữ Hán Việt ("Tham Lang") | Dịch nghĩa đen ("con sói tham lam") |
| Đỏ son cho một điểm nhấn mỗi vùng | Tô đỏ hàng loạt sao xấu kiểu cảnh báo |
| Vàng cho viền và hoa văn | Vàng cho thân bài chữ nhỏ |
| Font có subset `vietnamese` | Font chỉ có latin (Poppins, Libre Baskerville) |
| Watermark ≤ 12% opacity | Hoa văn đè lên chữ |

---

## 11. Việc tiếp theo
- [x] Bộ asset con giáp, khung board/ô cung, Thiên bàn, hero, nút (§5) + `ATTRIBUTION.md`.
- [x] Vẽ lại `animals/cat.svg` (mèo ngồi) cho cung Mão; trước đó file trùng hệt `tiger.svg`.
- [ ] Vẽ phần còn thiếu ở §5: `HoiVanBorder`, `CloudCorner`, `LotusDivider`, `LotusBullet`, `SealBadge`, `BranchGlyph`.
- [ ] Mockup `/` và `/la-so` (light và dark) để chốt mức độ trang trí trước khi code.
- [ ] Nếu tìm được theme Community trên tweakcn phù hợp hơn: so lại bằng bảng §1 và contrast §3.3, rồi chỉ thay base. Token brand ở §3.1 giữ nguyên.
