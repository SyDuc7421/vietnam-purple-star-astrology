# SPEC — Tử Vi (MVP)

> Status: Draft v0.3 · 2026-10-20
> Owner: April
> Repo: `purple-star-astrology` (repo mới, không dựa trên app `ziwei-doushu` cũ) · Tên hiển thị trên web: **"Tử Vi"** (tạm)
> Scope MVP: **lập lá số Tử Vi (Nam phái) + giải thích lá số dựa trên rule + knowledge base + AI**. Không có thanh toán, gói báo cáo, affiliate, tài khoản.

---

## 1. Mục tiêu & phạm vi

### 1.1 Goals
- G1. Lập lá số Tử Vi Đẩu Số chuẩn **Nam phái Việt Nam** từ ngày/giờ sinh dương lịch, chính xác ngang các site tham chiếu (đo bằng golden test, §10).
- G2. Hiển thị lá số dạng **bàn 12 cung** truyền thống, click từng cung để xem giải thích.
- G3. Luận giải **có căn cứ**: mọi nhận định của AI phải truy được về fact của lá số + rule cách cục + entry trong knowledge base. Không có "AI tự nhớ sao".
- G4. Kết quả **ổn định**: cùng lá số + cùng version → cùng nội dung (cache, temperature thấp).

### 1.2 Non-goals (MVP)
- Gói báo cáo, thanh toán (PayOS), promo, affiliate/UTM.
- Tài khoản người dùng, đăng nhập.
- Bát Tự / Tứ Trụ, đối chiếu Tử Vi ↔ Bát Tự (Phase 3).
- Phase 2 đã làm: xuất PDF qua bản in của trình duyệt (DESIGN.md §9), gửi lá số qua email (§8 `/api/email`), hỏi đáp nối tiếp theo lá số (§7 section `ask`, `history`).
- Blog / Học Tử Vi / Từ điển (ngoài phạm vi engine).

### 1.3 Nguyên tắc thiết kế
- **Deterministic trước, AI sau.** Mọi thứ tính được bằng code thì code tính (an sao, tam phương, cách cục, hạn). LLM chỉ làm *synthesis + diễn đạt*.
- **Canonical ID ≠ display label.** Engine dùng ID ASCII (`thien_phu`, `dieu_khach`); tiếng Việt chỉ ở lớp hiển thị và knowledge content.
- **Mọi thứ có version**: `engine_version`, `rules_version`, `kb_version`, `prompt_version`, `model`.
- **Tiếng Việt là ngôn ngữ gốc, thuật ngữ Hán Việt giữ nguyên.** Tên sao, cung, cách cục, can chi, vòng sao **không bao giờ được dịch nghĩa đen**: "Tham Lang" là Tham Lang, không phải "con sói tham lam"; "Thất Sát" không phải "bảy lần giết"; "Thiên Cơ" không phải "cơ hội trời cho". Nếu cần diễn giải, viết dạng *"Tham Lang (chủ về dục vọng, giao tế, tài nghệ)"*, tức là giải thích **tính chất** chứ không chuyển ngữ tên. Áp dụng cho UI, KB, prompt và validator (§7.4, §7.5).

---

## 2. User flow

```
[/]  Form lập lá số
  Họ tên* · Ngày sinh dương lịch* (dd/mm/yyyy) · Giờ sinh* (12 khung) · Giới tính*
  Nơi sinh (Bắc/Nam — chỉ hiện khi năm sinh < 1976)
  Công việc (tùy chọn) · Mối quan hệ (tùy chọn)
  [Lập lá số]
        │
        ▼
[/chart?name=…&dob=YYYY-MM-DD&hour=0..11&gender=male|female&region=north|south&late_rat_hour=1]
  ├─ Bàn lá số 12 cung (render ngay, < 1s)
  ├─ Tóm tắt nhanh (rule-based, không gọi AI): Mệnh/Thân/Cục/Mệnh chủ/Thân chủ, chính tinh cung Mệnh, cách cục phát hiện được
  ├─ Click 1 cung → panel "Giải thích cung" (KB lookup ngay; nút "Luận giải AI" → stream)
  └─ Nút "Luận giải tổng quan" → stream các section AI (§7.3)
```

- URL là source of truth (share được, reload được). Không lưu PII phía server ngoài cache báo cáo (§8).
- "Lá số đã lưu": lưu danh sách input trong `localStorage` (không cần tài khoản).

---

## 3. UI/UX

### 3.1 Định hướng thiết kế: "Việt cổ / cung đình"
> Chi tiết token, font, ornament, component: xem **`DESIGN.md`**. Nếu DESIGN.md mâu thuẫn với mục này thì DESIGN.md đúng (riêng về visual).
**Tinh thần:** trang trọng như một bản sắc phong hay một trang sách cổ trên giấy dó; hoa văn Việt làm khung và nền, còn nội dung (sao, cung, luận giải) vẫn là thứ đọc rõ nhất. Hoa văn chỉ để trang trí, không bao giờ cản trở việc đọc.

**Nguồn cảm hứng (di sản chung, tự vẽ lại):**
| Nguồn | Dùng ở đâu |
|---|---|
| Trống đồng Đông Sơn (mặt trời nhiều cánh, vành đồng tâm, chim Lạc, hoa văn răng cưa) | watermark mờ ở Thiên bàn và hero; loading spinner (vành xoay) |
| Hồi văn / triện văn (viền gấp khúc vuông) | khung viền bàn lá số, viền card, divider |
| Mây cuộn (vân mây cung đình Nguyễn) | góc khung, nền section, hiệu ứng trôi nhẹ |
| Sen (đài sen, cánh sen thời Lý–Trần) | icon bullet, dấu ngăn đoạn trong luận giải |
| Rồng thời Lý (thân uốn mềm hình sin, không vảy dữ) | điểm nhấn hero / logo (tùy chọn) |
| Tranh khắc gỗ dân gian (nét khắc, mảng màu phẳng) | phong cách vẽ 12 con giáp trong ô cung |
| Sơn mài, giấy dó, gỗ chạm | chất liệu nền và texture |

**Palette (design tokens, định nghĩa trên `:root`):**
| Token | Chất liệu gợi ý | Vai trò |
|---|---|---|
| `--paper` | ngà giấy dó | nền light |
| `--lacquer` | đen sơn then | nền dark, chữ chính light |
| `--cinnabar` | đỏ son | primary, nhấn, cung đang chọn |
| `--gilt` | vàng kim nhũ / hoàng thổ | viền, hoa văn, tiêu đề |
| `--wood` | nâu gỗ chạm | text phụ, đường kẻ |
| `--jade` | xanh ngọc/lục men | trạng thái thành công, hành Mộc |
- Màu ngũ hành của sao lấy từ palette này (Kim: ngà/bạc, Mộc: lục, Thủy: chàm/đen, Hỏa: son, Thổ: hoàng thổ) và **phải đạt WCAG AA** trên cả nền giấy lẫn nền sơn mài. Không chỉ dựa vào màu để phân biệt: kèm ký hiệu hành khi hover/focus.
- **Dark mode = "sơn mài"**: nền đen sơn then, hoa văn kim nhũ, chữ ngà.

**Typography:**
- Tiêu đề: serif có chân, dáng cổ điển. Thân bài: serif hoặc sans dễ đọc. **Bắt buộc có subset `vietnamese`** và hiển thị đúng dấu chồng (ặ, ổ, ữ…) ở mọi weight; kiểm tra lúc chọn font, render thử bộ chuỗi kiểm thử dấu.
- Chữ Hán / Nôm (vd 子 丑 寅 cho địa chi) **chỉ được dùng làm hoa văn trang trí**, có `aria-hidden`, không bao giờ thay cho chữ Quốc ngữ. Quy tắc ngôn ngữ ở §1.3 áp dụng cho mọi nội dung đọc.

**Bàn lá số theo phong cách:**
- Khung ngoài viền hồi văn kim nhũ, bốn góc là mây cuộn.
- Mỗi ô cung có nền giấy, hình con giáp của địa chi (khắc gỗ, opacity thấp) làm watermark, tên cung viết hoa có đường gạch son.
- Thiên bàn có nền mặt trống đồng mờ phía sau thông tin.
- Badge Tuần/Triệt dạng **ấn triện son** đặt trên đường biên giữa hai cung.
- Cung đang chọn: viền son dày, và tam phương nối bằng đường chỉ kim nhũ.

**Motion:** nhẹ và chậm (mây trôi, vành trống đồng xoay khi loading, panel mở như cuộn giấy). Tắt hoàn toàn khi `prefers-reduced-motion`.

**Asset & bản quyền:**
- Mọi hoa văn và minh họa đều **tự vẽ dạng SVG** (hoặc thuê vẽ), lấy cảm hứng từ hiện vật thật. Ảnh tham khảo hiện vật chỉ để tham khảo, không nhúng.
- **Không dùng lại** asset, text, logo, màu nhận diện hay file thiết kế của tuvidaiviet.com hay site khác. Có thể tham khảo họ về *mức độ* trang trí, nhưng thành phẩm phải là bộ hoa văn riêng.
- Thư viện asset đặt ở `frontend/public/assets/`, kèm `ATTRIBUTION.md` ghi nguồn cảm hứng của từng mẫu.

**Kế thừa có chủ đích:** chỉ giữ **quy ước chung của lá số Tử Vi** (bàn 4×4, vị trí địa chi, ký hiệu M/V/Đ/B/H, màu ngũ hành) và **UX flow** ở §2.

**Responsive:** trên mobile giảm hoa văn (bỏ góc mây, giữ viền hồi văn mảnh) để ưu tiên chữ.

### 3.2 Pages (MVP)
| Route | Nội dung |
|---|---|
| `/` | Hero ngắn + form lập lá số (§2). Validate client-side; ngày không hợp lệ / tương lai → báo lỗi inline. |
| `/chart` | Bàn lá số + tóm tắt + panel cung + luận giải AI. |
| `/saved` | Danh sách lá số đã lưu (localStorage). |

### 3.3 Bàn lá số (Board)
Layout 4×4, 12 cung theo địa chi cố định, ô trung tâm 2×2 là **Thiên bàn**:

```
┌──────┬──────┬──────┬──────┐
│  Tỵ  │  Ngọ │  Mùi │ Thân │
├──────┼──────┴──────┼──────┤
│ Thìn │             │  Dậu │
├──────┤  THIÊN BÀN  ├──────┤
│  Mão │             │ Tuất │
├──────┼──────┬──────┼──────┤
│  Dần │  Sửu │  Tý  │  Hợi │
└──────┴──────┴──────┴──────┘
```

**Mỗi ô cung** (trên → dưới):
1. Header: `Can.Chi` cung (vd `G.Ngọ`) · **Tên cung** (vd MỆNH, đánh dấu `<Thân>` nếu Thân cư) · số Đại hạn.
2. Chính tinh (to, đậm) kèm đắc tính `(M|V|Đ|B|H)`; cung Vô Chính Diệu hiển thị "VCD".
3. Hai cột: **Sao tốt** (trái) · **Sao xấu** (phải); sao lưu niên prefix `L.`.
4. Footer: vòng Tràng Sinh · Tiểu hạn (địa chi).
- Màu chữ theo ngũ hành của sao: Kim/Mộc/Thủy/Hỏa/Thổ, lấy từ palette ở §3.1 (đủ contrast WCAG AA ở cả light/dark).
- **Tuần/Triệt**: badge đặt trên **đường biên giữa hai cung** bị án ngữ (không đặt trong cung).
- Cung đang chọn: viền nổi; tam phương tứ chính của cung đang chọn: highlight nhẹ + đường nối (toggle).

**Thiên bàn** (ô giữa): Họ tên · Ngày giờ dương/âm + can chi năm/tháng/ngày/giờ · Năm xem · Âm Dương (Dương Nam/Âm Nữ…) · Bản mệnh (nạp âm) · Cục · Mệnh chủ · Thân chủ · Thân cư · Thuận/Nghịch lý.

**Responsive**: desktop render canvas cố định rồi scale-to-fit container; mobile (< 640px) cho phép pinch-zoom board **và** có view dạng list 12 cung (accordion) để đọc.

### 3.4 Panel giải thích cung
- Hiện ngay bên dưới bàn lá số, đổi theo cung đang chọn (chi tiết: DESIGN.md §9).
- Nội dung theo thứ tự:
  1. **Facts** (deterministic): chính tinh + đắc tính, phụ tinh quan trọng, Tứ Hóa, sát tinh hội chiếu, Tuần/Triệt, tam phương tứ chính.
  2. **Cách cục liên quan** (rule engine) + giải thích từ KB.
  3. **Ý nghĩa sao trong cung** (KB lookup theo `star × palace × brightness`).
  4. Nút **"Luận giải AI cho cung này"** → stream (§7).
- Mỗi đoạn AI hiển thị "căn cứ" (chip fact/rule/KB đã dùng), click chip → highlight trên board.

### 3.5 Trạng thái
- Loading board: skeleton 12 ô. Lỗi engine: thông báo + giữ nguyên form để sửa.
- Streaming AI: hiển thị theo section; section bị validator reject đang regenerate → "Đang kiểm tra lại…".
- Disclaimer cố định cuối trang: nội dung mang tính tham khảo, không thay thế tư vấn chuyên môn.

---

## 4. Kiến trúc

```
Next.js (App Router, shadcn/ui, Tailwind)
  ├─ UI: /, /chart, /saved
  └─ Route handlers (BFF): /api/chart, /api/interpret (SSE), /api/email
            │ HTTP (internal)
            ▼
Engine service (Python, FastAPI)
  ├─ [1] normalize   ── input → lunar date, hour index, tz
  ├─ [2] chart       ── lasotuvi fork (patched) → Chart JSON
  ├─ [3] facts       ── tam phương, Tứ Hóa, sát tinh hội, VCD, hạn…
  ├─ [4] rules       ── YAML rule DSL → cách cục matches
  └─ [5] kb          ── structured lookup → KB snippets
            │
Interpretation worker (trong Next.js hoặc service riêng)
  ├─ [6] prompt builder (per section)
  ├─ [7] LLM provider (adapter: Anthropic / OpenAI)
  ├─ [8] validator (claims ↔ facts)
  └─ [9] cache (Postgres, key = hash)
```

- **Tại sao Python cho engine**: lasotuvi là Python; giữ nguyên để tránh lỗi khi port. Port sang TS là việc tùy chọn ở Phase 3, khi golden test đã khóa hành vi.
- **Stateless engine**: `/chart` và `/facts` là pure function của input → cache được ở CDN/edge theo query.

---

## 5. Chart engine

### 5.1 Input contract
```json
{ "dob": "YYYY-MM-DD", "hour": 0, "gender": "male|female",
  "region": "north|south", "late_rat_hour": false, "view_year": 2026 }
```
- `hour`: 0=Tý (23:00–00:59), 1=Sửu, …, 11=Hợi. Chuyển sang lasotuvi: `gioSinh = hour + 1`.
- `late_rat_hour`: chỉ đi với `hour = 0`; sinh 23:00–23:59 (xem docs/decisions/004). Họ tên không gửi sang engine (§9).
- `view_year`: mặc định năm hiện tại; dùng cho tiểu hạn, sao lưu niên.

### 5.2 Normalization
- Dương → âm lịch: thuật toán Hồ Ngọc Đức (đã có trong lasotuvi `Lich_HND`, nhận tham số `timeZone`).
- **Timezone lịch sử: hỗ trợ ở MVP.**
  - Form thêm field **"Nơi sinh"**: `north` (mặc định) | `south`. Field chỉ hiện khi năm sinh < 1976.
  - Offset tra từ `data/vn_tz_history.yaml`, sau đó truyền vào `timeZone` cho phần đổi lịch:

    | Giai đoạn | `south` (Sài Gòn, theo tzdata `Asia/Ho_Chi_Minh`) | `north` (Hà Nội) |
    |---|---|---|
    | 1911-05-01 → 1942-12-31 | +7 | +7 |
    | 1943-01-01 → 1945-03-14 | +8 | +8 |
    | 1945-03-15 → 1945-09-01 | +9 | +9 |
    | 1945-09-02 → 1947-03-31 | +7 | +7 |
    | 1947-04-01 → 1955-06-30 | +8 | cần xác minh |
    | 1955-07-01 → 1959-12-31 | +7 | cần xác minh |
    | 1960-01-01 → 1967-08-07 | +8 | +8 |
    | 1967-08-08 → 1975-06-12 | +8 | **+7** |
    | từ 1975-06-13 | +7 | +7 |

  - Nguồn: IANA tzdata (`Asia/Ho_Chi_Minh`); mốc miền Bắc 08/08/1967 theo thread IANA tz mailing list 05/2011. Các ô "cần xác minh" giữ giống miền Nam cho đến khi có nguồn tốt hơn.
  - Golden test bắt buộc: **Tết Mậu Thân 1968** phải ra hai ngày khác nhau cho `north` và `south`.
- **Giờ Tý muộn (23:00–23:59): tính sang ngày hôm sau** (cả ngày âm lẫn can chi ngày). Form tách "Tý sớm" / "Tý muộn", gửi `late_rat_hour=1` (docs/decisions/004).
- Validate: năm 1900–2100, ngày hợp lệ.

### 5.3 Base engine & patches
Fork [`doanguyen/lasotuvi`](https://github.com/doanguyen/lasotuvi) (MIT, giữ LICENSE + attribution). Các patch đã xác định khi đối chiếu với lá số tham chiếu (dương lịch 01/10/2026, giờ Mão, nữ):

| ID | Hạng mục | lasotuvi gốc | Đúng (theo tham chiếu) |
|---|---|---|---|
| P1 | Can chi tháng | Đinh Mùi | Đinh Dậu (tháng 8 âm = Dậu) |
| P2 | Mệnh chủ / Thân chủ | Lộc Tồn / Thiên Lương (tra bảng bằng can) | Cả hai theo **chi năm sinh** — khớp 3 lá số tham chiếu, còn tranh cãi (docs/decisions/001) |
| P3 | Phá Toái | Dậu | an theo chi năm (Tý Ngọ Mão Dậu → Tỵ) |
| P4 | Thiên Giải | Tuất | khởi Thân tháng 1, thuận theo tháng |
| P5 | Âm Dương thuận/nghịch lý | "nghịch lý" | kiểm lại quy tắc so âm dương năm sinh với âm dương cung Mệnh |
| P6 | Trùng tên Quan Phù | 2 sao "Quan phù" | vòng Bác Sĩ → "Quan Phủ", vòng Thái Tuế → "Quan Phù" |
| P7 | Ngũ hành sao | bảng gốc | theo đa số nguồn cho 6 sao (Bát Tọa, Hữu Bật, Tam Thai, Thiên Không, Thiên Phúc, Trực Phù); Phượng Các, Tử Phù, LN Văn Tinh còn chờ (docs/decisions/006, 007) |
| P8 | Sao lưu niên | không có | thêm L.Thái Tuế, L.Lộc Tồn, L.Kình Dương, L.Đà La, L.Thiên Mã, L.Tang Môn, L.Bạch Hổ, L.Thiên Khốc, L.Thiên Hư theo năm xem. "LN Văn Tinh" là sao gốc theo can năm sinh, không phải sao lưu (docs/decisions/003) |
| P9 | Đắc tính | thiếu cho Tứ Hóa, nhiều phụ tinh | bổ sung bảng miếu/vượng/đắc/hãm cho phụ tinh — hiện chỉ một phần, suy từ golden (docs/decisions/002) |
| P10 | Bug Python | `is` với int literal | đổi sang `==` |
| P11 | Vòng Tràng Sinh | Thai/Dưỡng bị đảo | sau Tuyệt là Thai rồi Dưỡng |
| P12 | Bug Python | object Sao dùng chung, đắc tính rò giữa các lá số | an đắc tính trên bản sao |
| P13 | Hỏa / Linh | năm Tị Dậu Sửu đảo cung khởi | Hỏa khởi Mão, Linh khởi Tuất |
| P14 | Khôi / Việt | đảo ở Đinh, Mậu, Tân, Nhâm; Canh ở Mùi | Giáp Mậu Sửu · Ất Kỷ Tý · Bính Đinh Hợi · Nhâm Quý Mão · Canh Tân Ngọ (câu phú Việt Nam "Canh Tân phùng Mã Hổ"; khác tuvidaiviet — docs/decisions/007) |
| P15 | Lưu Hà | Đinh Thìn, Canh Thân | Đinh Thân, Canh Thìn (theo tham chiếu, còn tranh cãi) |
| P16 | Tứ Hóa | Canh: Khoa Đồng Kỵ Âm; Nhâm: Khoa Phủ | Canh: Khoa Âm Kỵ Đồng; Nhâm: Khoa Tả Phù (biến thể trường phái) |
| P17 | Đắc tính Xương/Khúc | Mão Đ, Thìn H | Mão H, Thìn Đ |
| ~~P18~~ | Cô Thần / Quả Tú năm Thìn | Tị / Sửu (bảng truyền thống) | **Đã bỏ** — giữ Tị / Sửu theo đa số nguồn (docs/decisions/007) |

> P13–P17 và Thân chủ năm Tý (Hỏa Tinh) rút từ đối chiếu lá số tuvidaiviet.com (docs/decisions/005); P14, P18, P7 chốt lại sau đối chiếu thêm nguồn (docs/decisions/006, 007).

> Mọi patch phải có test case trước khi sửa (§10.1).

### 5.3.1 Trường phái & chính sách quyết định
- **Mục tiêu: Nam phái.** Với mỗi điểm còn tranh cãi (P5, P7, P9, bảng Tứ Hóa, cách an một số sao), quyết định dựa trên **đối chiếu các nguồn mở** thay vì chọn cảm tính.
- Quy trình cho mỗi điểm tranh cãi:
  1. Chạy cùng bộ input qua các nguồn ở bảng dưới (harness `tools/crosscheck/`), xuất bảng so sánh.
  2. Ưu tiên: (a) đa số các nguồn **theo Nam phái** đồng ý → chọn; (b) hòa / chia rẽ → giữ lasotuvi, gắn cờ `disputed`; (c) có chuyên gia → chuyên gia chốt.
  3. Ghi lại trong `docs/decisions/NNN-<topic>.md`: các phương án, nguồn nào theo phương án nào, lựa chọn, lý do.
- Mọi lựa chọn có thể đổi được qua config (`school_profile.yaml`), mặc định `nam_phai`.

| Nguồn | Ngôn ngữ | License | Vai trò |
|---|---|---|---|
| [doanguyen/lasotuvi](https://github.com/doanguyen/lasotuvi) | Python | MIT | **Base engine** (fork) |
| [thaylinh/tuvi-api](https://github.com/thaylinh/tuvi-api) | PHP | không có | Đối chiếu output; có Tứ Hóa 3 trường phái (Trung Châu, Thư Mân, Bắc Phái), tự ghi tham khảo iztro + lasotuvi |
| [0xaldric/tuvi](https://github.com/0xaldric/tuvi) | TS (NestJS) | không có | Đối chiếu output |
| [SylarLong/iztro](https://github.com/SylarLong/iztro) | TS | MIT | Đối chiếu phần chung với Trung Quốc (Tứ Hóa, đắc tính chính tinh); **không** dùng làm chuẩn cho sao/quy ước riêng của Nam phái |
| Lá số tham chiếu nhập tay | — | — | Ground truth cho golden test |

> Repo **không có license** chỉ được chạy để so sánh output và đọc tham khảo; **không copy code** vào sản phẩm.

### 5.4 Output: Chart JSON (canonical)
```json
{
  "meta": { "engine_version": "0.2.0", "input": {…} },
  "center": {
    "solar": "2026-10-01", "lunar": { "y": 2026, "m": 8, "d": 21, "leap": false },
    "stem_branch": { "year": "binh_ngo", "month": "dinh_dau", "day": "mau_than", "hour": "at_mao" },
    "yin_yang": "duong_nu", "nayin": "thien_ha_thuy", "cuc": { "id": "kim_tu_cuc", "number": 4 },
    "life_ruler": "pha_quan", "body_ruler": "hoa_tinh",
    "life_branch": "ngo", "body_branch": "ty", "yin_yang_harmony": "concordant",
    "tuan": ["dan", "mao"], "triet": ["thin", "ti"], "view_year": 2026
  },
  "palaces": [
    {
      "branch": "ngo", "stem": "giap", "name": "menh", "is_body": false,
      "decade_start": 4, "minor_limit_branch": "thin", "life_stage": "duong",
      "stars": [
        { "id": "that_sat", "kind": "main", "brightness": "M", "element": "kim", "polarity": null },
        { "id": "kinh_duong", "kind": "minor", "brightness": "H", "element": "kim", "polarity": "bad" },
        { "id": "thai_tue", "kind": "minor", "element": "hoa", "polarity": "bad", "flowing": true }
      ]
    }
  ]
}
```
- `polarity` (tốt/xấu) lấy từ `saoLoai` của lasotuvi (<10 tốt, >10 xấu), có override table.
- Display label: `i18n/vi.json` map `id → "Thất Sát"`.

---

## 6. Facts & Rules

### 6.1 Fact extractor
Pure function `Chart → FactSheet`. Mỗi fact có `id` ổn định để AI trích dẫn và validator kiểm.

| Fact type | Ví dụ id | Nội dung |
|---|---|---|
| `star_in_palace` | `f.menh.that_sat` | sao, cung, đắc tính |
| `trine` | `f.menh.trine` | 4 cung tam phương tứ chính + sao trong đó |
| `transformation` | `f.transformation.ky` | Hóa X ở cung nào, đi với sao nào |
| `malefic_convergence` | `f.menh.malefic_convergence` | Kình/Đà/Không/Kiếp/Hỏa/Linh trong tam phương |
| `flanking` | `f.menh.flank` | cặp sao giáp cung (Tả Hữu, Xương Khúc, Kình Đà…) |
| `no_main_star` | `f.phu_mau.no_main_star` | Vô Chính Diệu + chính tinh mượn từ đối cung |
| `voids` | `f.tai_bach.tuan` | cung bị Tuần/Triệt |
| `period` | `f.period.current_decade` | đại hạn/tiểu hạn theo tuổi tại `view_year` |
| `body_palace` | `f.body_palace` | Thân cư cung nào |

### 6.2 Rule DSL (cách cục)
File YAML trong `rules/`, mỗi rule một file, có version:
```yaml
id: sat_pha_tham
name_key: pattern.sat_pha_tham       # label + mô tả nằm trong KB
sources:                              # bắt buộc, docs/decisions/013
  - { work: quanshu_vi, loc: tr.N }                                    # bản dịch Toàn Thư
  - { work: quanshu_zh, quote_zh: "<câu Hán>", loc: "<tiêu đề mục>" }  # Hán văn, test kiểm có trong docs/classics
  - { work: convention, note: "<vế nào là thông lệ>" }
  - { work: inference, note: "<vế nào là diễn giải>" }
scope: menh                           # palace được xét (hoặc "any")
when:
  all:
    - trine_has_all: [that_sat, pha_quan, tham_lang]
modifiers:
  - if: { trine_has_any: [kinh_duong, da_la, dia_khong, dia_kiep] }
    effect: lower
    note_key: pattern.sat_pha_tham.gap_sat
  - if: { trine_has_any: [hoa_loc, loc_ton] }
    effect: raise
    note_key: pattern.sat_pha_tham.gap_loc
evidence: [trine]                     # fact types dùng làm căn cứ
status: draft                         # draft | agent_reviewed | expert_reviewed
review: { by: null, at: null, notes: null }
```
- Primitive tối thiểu: `palace_has`, `palace_has_all/any`, `trine_has_all/any`, `opposite_has_any`, `flank`, `brightness_in`, `branch_in`, `no_main_star`, `not`, `all/any`. Bản cài đặt thêm `is_body`, `void`, `void_on`, `star_at`, `one_per_palace`, `same_palace`, `count_at_least`, `transforms`, `in_palace`, `six_harmony` (engine/src/tuvi_engine/rules.py).
- Test dương/âm khai báo ngay trong file rule (`tests:` — lá số tổng hợp theo `menh`, `stars`, `than`, `tuan`, `triet`).
- Nguồn: mỗi rule có `sources` (`rules.validate_sources`); trích dẫn Hán tra bằng `classics.find` trong corpus 紫微斗數全書 卷一–三 (`docs/classics/`). Đo tỉ lệ khớp bằng `engine/tools/sweep_rules.py`.
- Output: `RuleMatch { rule_id, palace, effect[], evidence_fact_ids[] }`.

**Danh sách cách cục khởi đầu (~30, điều kiện cần được Reviewer Agent đối chiếu — §7.7):**
Tử Phủ Đồng Cung · Tử Phủ Vũ Tướng · Sát Phá Tham · Cơ Nguyệt Đồng Lương · Cự Nhật · Nhật Nguyệt Tịnh Minh · Nhật Xuất Phù Tang · Nguyệt Lãng Thiên Môn · Minh Châu Xuất Hải · Thạch Trung Ẩn Ngọc · Phủ Tướng Triều Viên · Tham Vũ Đồng Hành · Cự Cơ Mão Dậu · Tả Hữu Giáp Mệnh · Xương Khúc Giáp Mệnh · Khôi Việt Giáp Mệnh · Kình Đà Giáp Mệnh · Không Kiếp Giáp Mệnh · Hỏa Linh Giáp Mệnh · Lộc Mã Giao Trì · Song Lộc · Tam Hóa Liên Châu · Hóa Kỵ thủ Mệnh · Mệnh Vô Chính Diệu · Thân Mệnh Đồng Cung · Linh Xương Đà Vũ · Văn Quế Văn Hoa · Lộc Tồn thủ Mệnh · Kình Dương thủ Mệnh · Tuần/Triệt án Mệnh.

---

## 7. Knowledge base & AI interpretation

### 7.1 Knowledge base
Structured content, tra theo key (không dùng vector search cho luận giải lá số):

| Collection | Key | Ước lượng số entry |
|---|---|---|
| `star_palace` | `{star}.{palace}.{brightness_group}` | 14 chính tinh × 12 cung × {miếu-vượng, đắc-bình, hãm} |
| `star_general` | `star.{star}` | tất cả sao (ý nghĩa chung, tính chất, ngũ hành) |
| `palace` | `palace.{palace}` | 12 cung: chủ đề, câu hỏi cung trả lời |
| `patterns` | `pattern.{id}[.{modifier}]` | ~30 cách cục + biến thể |
| `transformations` | `hoa_{x}.{palace}` | 4 × 12 |
| `combos` | `combo.{id}.{palace}` | tổ hợp sao tại cung (chính tinh + sát/hóa/cát cụ thể), có điều kiện `when` + test; nội dung cụ thể hơn `star_palace` (biểu hiện, mức nặng nhẹ) |
| `periods` | `decade.{palace}`, `minor_limit.*`, `period.guide`, `period_star.*` | hướng dẫn luận hạn |

Entry format (Markdown + front-matter):
```markdown
---
key: that_sat.menh.mieu_vuong
version: 1
status: draft            # draft | agent_reviewed | expert_reviewed
sources: ["tự biên soạn", "tham khảo: <sách/tác giả>"]
---
**Tính chất:** …  **Thuận lợi:** …  **Cần lưu ý:** …
```
- **Nguồn nội dung**: tự biên soạn hoặc LLM nháp → người review. **Không chép nguyên văn** sách/web có bản quyền; chỉ ghi nguồn tham khảo.
- Lưu trong repo (`kb/`, xem `kb/README.md`). Engine đọc trực tiếp lúc khởi động; `kb_version` = hash nội dung. `sao.` / `cung.` có tiền tố vì `phuc_duc` vừa là sao vừa là cung.
- **Glossary** `kb/glossary.yaml`: mọi thuật ngữ Hán Việt (sao, cung, cách cục, vòng sao, can chi), gồm `id`, `label` (chuẩn chính tả, viết hoa từng âm tiết: "Tham Lang"), `aliases` (Tham lang, Tham-Lang…), `gloss` (tính chất một dòng), và `forbidden_literal` (vd `["sói tham lam", "con sói"]`). Glossary là nguồn cho i18n label, prompt và validator.
- Vector search (pgvector): chưa cần. Hỏi đáp nối tiếp (`ask`) nạp cả lá số vào context nên không phải tìm KB theo câu hỏi; xét lại nếu context vượt giới hạn.

### 7.1.1 Phương pháp luận giải tham khảo
[duandigi/tu-vi-dau-so-research](https://github.com/duandigi/tu-vi-dau-so-research) (MIT, 07/2026) là một agent skill mô tả quy trình luận giải 9 tầng: chất lượng dữ liệu → Mệnh–Cục–Âm Dương → Mệnh/Thân → chính cung → tam phương tứ chính → cung giáp & liên cung → Tứ Hóa → vận hạn → nghiệm lý/phản chứng. Repo cũng có ma trận chứng cứ, cách xử lý mâu thuẫn (chính cung tốt nhưng tam phương xấu, gốc tốt nhưng vận xấu…), và tách kết luận thành 3 loại: cấu trúc / kịch bản / thời điểm.
- Dùng làm **khung thứ tự cho prompt và fact extractor** (§6.1, §7.3), cùng quy tắc xử lý mâu thuẫn cho system prompt.
- Cần đánh giá kỹ các file `REASONING_ENGINE.md`, `STAR_KNOWLEDGE_BASE.md`, `PALACE_CROSS_REFERENCE.md`, `OUTPUT_CONTRACT.md` trước khi tái sử dụng (giữ attribution MIT).

### 7.2 Context assembly
Với mỗi section: `FactSheet (lọc theo section)` + `RuleMatch[]` + `KB snippets (key lookup)` + `user_context {age, gender, occupation?, relationship?}` → prompt. Không cắt KB theo ngân sách token: nạp mọi entry liên quan (chính tinh cung trọng tâm, cách cục, Tứ Hóa, chính tinh các cung tam phương trong đúng cung của nó, cung, phụ tinh), xếp theo thứ tự đó; câu phú khớp đưa hết, model tự chọn câu sát. Ưu tiên độ sâu của luận giải hơn chi phí token.

### 7.3 Sections (MVP)
| Section id | Nội dung | Fact chính |
|---|---|---|
| `overview` | Bản mệnh, khí chất, điểm nổi bật của lá số | Mệnh, Thân, tam phương Mệnh, cách cục |
| `palace.{palace}` | Luận 1 cung (on-demand khi click) | star_in_palace, tam phương, Tứ Hóa, Tuần/Triệt |
| `current_decade` | Đại hạn đang chạy (10 năm) | period, cung đại hạn + tam phương |
| `yearly` | Năm xem (`view_year`) | đại hạn đang chạy (bối cảnh), tiểu hạn, sao lưu niên, Lưu Tứ Hóa năm |
| `monthly` | 12 tháng âm lịch của năm xem (on-demand) | tháng Giêng tại lưu Đẩu Quân (docs/decisions/010), sao mọi cung kể cả sao lưu, hạn hiện tại, Lưu Tứ Hóa |
| `ask` | Câu hỏi tự do của người xem (`question`, ≤ 300 ký tự) kèm `history`: tối đa 4 lượt hỏi trước trong cùng cuộc hỏi đáp, mỗi câu trả lời là câu tóm tắt + đoạn "Trả lời", cắt 800 ký tự, chỉ để hiểu câu hỏi nối tiếp, không làm căn cứ; lượt fallback không đưa vào; cả hai nằm trong cache key | cả lá số: sao, fact tổng hợp, cách cục, tổ hợp, câu phú 12 cung, hạn hiện tại, Lưu Tứ Hóa, lưu nguyệt; model tự chọn cung liên quan; trả lời theo mẫu kết luận tạm → căn cứ → phản chứng → thời điểm → điều cần để ý |
| `topic.{topic}` | Chuyên đề xuyên cung (on-demand): `career_finance`, `love_family`, `health` | cung chính + cung chức năng (`context.TOPICS`), fact tổng hợp, cách cục, tổ hợp, câu phú của mọi cung đó, hạn hiện tại |

### 7.4 Prompt & output contract
- System prompt cố định theo `prompt_version`: vai trò, giọng văn (tiếng Việt, rõ ràng, không hù dọa, không phán định mệnh tuyệt đối; lời khuyên chỉ ở dạng gợi ý gắn với xu hướng lá số, không đụng sinh mạng và quyết định lớn — chi tiết ở `kb/README.md` mục "Lời khuyên"), **chỉ được dùng facts/rules/KB được cung cấp**.
- **Quy tắc ngôn ngữ trong prompt**: giữ nguyên thuật ngữ Hán Việt đúng như `label` trong glossary; không dịch nghĩa đen tên sao/cung/cách cục; không chen tiếng Anh/Trung; khi giải thích thì dùng `gloss`. Prompt luôn kèm phần glossary của các sao có trong context.
- **Độ sâu**: không giới hạn số đoạn. Prompt yêu cầu đi hết các tầng xét (§7.1.1) mà lá số có dữ kiện; mỗi nhận định đi từ căn cứ (sao, vị trí, đắc tính, phối hợp) tới biểu hiện cụ thể trong đời sống của chủ đề cung; nói rõ sao nào tăng/giảm/đổi tính chất sao nào, cách cục thành trọn hay bị giảm vì gì; áp vào `occupation`/`relationship` nếu có; kết bằng đoạn tổng hợp. Mỗi đoạn có `heading`.
- Output **structured JSON** (JSON schema / tool call), không phải văn bản tự do:
```json
{
  "section": "overview",
  "paragraphs": [
    { "heading": "Chính tinh tại Mệnh", "text": "…", "claims": [
        { "statement": "Thất Sát miếu tại Mệnh…", "fact_ids": ["f.menh.that_sat"], "kb_keys": ["that_sat.menh.mieu_vuong"] } ] }
  ],
  "summary_one_line": "…"
}
```
- Render: client chuyển JSON → Markdown/React, hiển thị chip căn cứ.
- **Provider: OpenAI** (qua adapter để đổi được sau). Cấu hình bằng env: `OPENAI_API_KEY`, `OPENAI_MODEL` (generation), `OPENAI_REVIEW_MODEL` (Reviewer Agent), `temperature ≤ 0.3`.
  - Dev/test: dùng model rẻ nhất có hỗ trợ structured output (JSON schema). Chọn cụ thể lúc setup theo bảng giá hiện hành.
  - Đổi model là đổi cache key (§7.6), nên đổi model không làm hỏng kết quả cũ.
- Streaming SSE theo section.

### 7.5 Validator
Chạy sau mỗi section, trước khi lưu cache:
1. Mọi `fact_ids`/`kb_keys` phải tồn tại trong context đã gửi.
2. Mọi tên sao/cung/cách cục xuất hiện trong `text` (match theo từ điển label) phải khớp với facts của cung được nói tới.
3. Mọi mốc tuổi/năm phải nằm trong khoảng hạn đã tính.
4. Blocklist nội dung: tiên đoán chết chóc, bệnh hiểm nghèo, cam kết tài chính, khuyên đầu tư cụ thể, khuyên quyết định lớn (ly hôn, chia tay, kiện, bỏ việc).
5. **Ngôn ngữ**: không chứa cụm nào trong `forbidden_literal` của glossary; tên sao/cung phải khớp `label` hoặc `aliases` (chuẩn hóa về `label` khi render); không có ký tự Hán hay câu tiếng Anh.
- Fail → regenerate section (tối đa 2 lần) kèm danh sách lỗi; vẫn fail → trả bản rule-based (KB snippets ghép template) + log.

### 7.6 Cache
- Key: `sha256(canonical_chart_json + section + rules_version + kb_version + prompt_version + model)`.
- `user_context` (công việc/quan hệ) nằm trong key nếu được cung cấp.
- Hit → trả ngay (không gọi LLM). Invalidate tự nhiên khi bất kỳ version nào đổi.

### 7.7 Reviewer Agent
Thay cho chuyên gia ở MVP: một **LLM agent review offline** (không chạy trong request của user), dựa trên prompt engineering.

| Đối tượng | Input cho agent | Kiểm tra | Output |
|---|---|---|---|
| Rule cách cục (§6.2) | YAML rule + test cases + mô tả cách cục từ ≥ 2 nguồn tham khảo | điều kiện `when` có đúng định nghĩa không; modifier có thiếu/thừa; test có phủ | `verdict: pass/revise`, `issues[]`, đề xuất patch |
| KB entry (§7.1) | entry + glossary + entry liên quan | mâu thuẫn với entry khác; thuật ngữ sai; dịch nghĩa đen; giọng văn; nội dung tuyệt đối hóa | như trên |
| Báo cáo mẫu (§10.3) | lá số + facts + output AI | căn cứ có đúng facts; mâu thuẫn nội bộ; độ dễ hiểu | điểm theo rubric 1–5 + lý do |

- Prompt của reviewer có version riêng (`review_prompt_version`), rubric cố định, `temperature = 0`.
- Pass → `status: agent_reviewed`, ghi `review.by = "agent:<model>@<review_prompt_version>"`.
- Giới hạn: agent chỉ kiểm được tính **nhất quán** với nguồn và rubric, không thay thế được ground truth. Vì vậy giữ trạng thái `expert_reviewed` cho sau này. Những điểm `disputed` ở §5.3.1 không được agent tự chốt.
- Chạy bằng CLI: `pnpm review:rules`, `pnpm review:kb` (chưa làm); báo cáo mẫu: `engine/tools/review_reports.py` (Python, đọc output của `tools/eval_interpret.py`, 2026-11-12); có thể gắn vào CI cho các file thay đổi.

---

## 8. API

| Method | Path | Mô tả |
|---|---|---|
| GET | `/api/chart?name&dob&hour&gender&view_year` | → Chart JSON + display labels. Cacheable. |
| GET | `/api/facts?…` | → FactSheet + RuleMatch[] (debug + panel cung). |
| POST | `/api/interpret` | body `{ input, section }` (`input` = query string của `/chart`; công việc, mối quan hệ lấy từ đó làm `user_context`) → **SSE**: `section_start`, `paragraph`, `validating`, `section_done` (`source: ai|cache|fallback`), `error`. |
| POST | `/api/email` | body `{ input, email, website }` (`website` = ô bẫy bot) → gửi qua SMTP bằng nodemailer (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`, `SITE_URL`) email gồm link mở lại lá số, tóm tắt nhanh, cách cục và các phần luận giải chung đã có trong cache AI (không gọi AI thêm, không nhận nội dung từ client). Chưa cấu hình thì nút gửi ẩn. |
| GET | `/api/kb/{key}` | → KB entry (panel cung). |

Engine service (internal): `POST /v1/chart`, `POST /v1/facts`, `POST /v1/rules/match`, `POST /v1/context` (context theo section, §7.2), `GET /v1/kb/{key}`, `POST /v1/kb/lookup`.

Lỗi chuẩn: `{ "error": { "code": "INVALID_DATE", "message": "…" } }`.

---

## 9. Data & privacy
- Postgres (thư viện `postgres`, không dùng ORM vì chỉ có một bảng; bảng tự tạo ở lần dùng đầu; dev chạy bằng `docker compose up -d db`) — chỉ một bảng chính ở MVP:
  - `interpretation_cache(key PK, section, payload JSONB, versions JSONB, created_at, hit_count)`.
- **Không lưu họ tên** trong cache; tên chỉ dùng để hiển thị ở client. Chart canonical không chứa tên.
- Log: không log họ tên/ngày sinh đầy đủ; dùng hash input.
- Rate limit `/api/interpret` theo IP (chống đốt token).
- Email: không lưu địa chỉ; giới hạn 5 lần mỗi giờ theo IP và 3 lần mỗi ngày theo địa chỉ nhận (chống dùng form để rải thư); link trong email lấy từ `SITE_URL`, không lấy từ header Host.

---

## 10. Chất lượng & đánh giá

### 10.1 Golden tests (engine)
- `tests/golden/*.json`: input + chart kỳ vọng, nguồn từ lá số reference (sách, chuyên gia, hoặc site đối chiếu). Nhập thủ công, hoặc gọi API của site **có quyền dùng** với danh sách case chọn trước, số lượng nhỏ, tên giả, gọi tuần tự — không crawl hàng loạt (`engine/tools/fetch_reference.py`, docs/decisions/005).
- Chỗ nguồn được đánh giá là sai ghi trong `known_diffs` của file golden, kèm lý do.
- Tối thiểu 30 case, phủ: mỗi can năm (10), giờ Tý sớm/muộn, tháng nhuận, đổi năm âm quanh Tết, nam/nữ × âm/dương.
- Metric: % vị trí sao khớp; CI fail nếu < 100% trên bộ golden đã khóa.

### 10.2 Rules
- Mỗi rule có ≥ 1 test dương tính + ≥ 1 test âm tính.

### 10.3 AI
- Validator pass rate (lần đầu / sau retry), tỉ lệ fallback.
- Bộ ~20 lá số mẫu: Reviewer Agent (§7.7) chấm theo rubric (đúng căn cứ, không mâu thuẫn, dễ hiểu, đúng thuật ngữ) mỗi lần đổi `prompt_version`/`model`. Thỉnh thoảng người đọc lại một mẫu nhỏ để hiệu chỉnh rubric.
- Language check: tỉ lệ output vi phạm rule ngôn ngữ (§7.5 mục 5) phải bằng 0 sau validator.
- Determinism check: cùng key gọi 2 lần (bỏ qua cache) → so diff.

---

## 11. Milestones
| Phase | Deliverable | Exit criteria |
|---|---|---|
| **M1 — Engine** | lasotuvi fork + patches P1–P10 + Chart JSON + `/api/chart` | Golden 100% trên bộ đã khóa |
| **M2 — Board UI** | `/`, `/chart`, `/saved`, board 12 cung, panel cung (facts only) | Render đúng mọi golden case; mobile list view |
| **M3 — Facts & Rules** | FactSheet + rule engine + 30 cách cục (draft) | Test rules pass; panel hiển thị cách cục |
| **M4 — KB** | KB `star_palace` + `star_general` + `palace` + `patterns` (draft) | Mọi key được rule/facts tham chiếu đều có entry |
| **M5 — AI** | `/api/interpret` SSE, 4 section, validator, cache | Validator pass ≥ ngưỡng chốt sau đợt chấm đầu |
| Phase 2 | Hỏi đáp nối tiếp theo lá số, PDF, email (đã làm) | — |
| Phase 3 | Bát Tự + đối chiếu, port engine sang TS (tùy chọn) | — |

---

## 12. Open questions
1. ~~Trường phái chuẩn~~ → **Đã chốt**: Nam phái; điểm tranh cãi quyết định theo đối chiếu nguồn mở (§5.3.1).
2. ~~Timezone lịch sử~~ → **Đã chốt**: hỗ trợ ở MVP bằng field "Nơi sinh" (§5.2). Còn mở: offset miền Bắc giai đoạn 1947–1959.
3. ~~Giờ Tý muộn~~ → **Đã chốt**: tính sang ngày hôm sau.
4. ~~Review~~ → **Đã chốt**: Reviewer Agent dựa trên prompt engineering (§7.7).
5. ~~Provider~~ → **Đã chốt**: OpenAI, model rẻ cho giai đoạn test. Còn mở: ngân sách token mỗi lá số (đo sau M5).
6. ~~Tên~~ → **Đã chốt**: repo `purple-star-astrology`, tên web tạm "Tử Vi". Còn mở: palette, logo.
7. ~~Repo~~ → **Đã chốt**: repo mới; app cũ không hỗ trợ tốt tiếng Việt.
