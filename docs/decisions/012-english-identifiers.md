# 012 — Định danh trong code dùng tiếng Anh

- Trạng thái: **đã duyệt** (người dùng, 2026-11-15); plan `docs/superpowers/plans/2026-11-15-english-identifiers.md`

## Quyết định (người dùng chọn 2026-11-15)
- **Giữ slug Việt** cho id miền: sao (`tu_vi`, `kinh_duong`), cung (`menh`, `quan_loc`), can chi (`ty`, `giap`), cách cục và note key của rule (`gap_loc`, `kinh_da_giap`…), Hóa (`hoa_loc`…), Tuần/Triệt (`tuan`, `triet`), mức đắc tính (`mieu_vuong`, `dac_binh`, `ham`), nạp âm (`truong_luu_thuy`…). Đây là tên riêng, không có bản tiếng Anh chuẩn.
- **Dịch sang tiếng Anh** mọi định danh cấu trúc: thư mục, file, hàm, biến, type fact, field JSON, id fact, id section, key KB (phần tiền tố), toán tử DSL của rule, key gửi cho model, field của reviewer, route web.
- **Giữ tiếng Việt**: comment, docs, commit message, chuỗi mô tả test của vitest (`it("…")`), chữ trên giao diện, nội dung KB, nội dung prompt (trừ tên field được nhắc trong prompt).
- **Tên hàm test Python** (`def test_…`) đổi sang tiếng Anh.
- **Không đụng**: thư viện vendored `lasotuvi`, tên file golden (`1930-03-03_dan_duong_nam.json` là dữ liệu tham chiếu).

## Bảng đối chiếu

### Khái niệm
| Hiện tại | Mới | Ghi chú |
|---|---|---|
| cung (biến, field) | palace | `cung_cua`, `o_cung` → `palace_of`, `in_palace` |
| sao | star | `ten_sao` → `star_name`, `sao_id` → `star_id`, `sao_loai` → `star_kind` |
| chinh / chinh tinh | main / main_star | field `chinh` của fact → `main` |
| phu_tinh | minor_stars | fact type và id `f.<cung>.phu_tinh` |
| dai_han | decade | |
| dai_han_hien_tai | current_decade | cả id section |
| tieu_han | minor_limit | |
| luu (cờ sao lưu) | flowing | `luu: true` → `flowing: true`, id `f.<cung>.<sao>.luu` → `.flowing` |
| luu_nien | yearly | section |
| luu_nguyet | monthly | section, fact type; field `thang` → `month` |
| luu_tu_hoa | yearly_transformation | fact type, id `f.period.yearly_transformation.<loc\|quyen\|khoa\|ky>` |
| tu_hoa | transformation | fact type; `hoa` → `transformation`, `hoa_goc` → `natal_transformations`, `hoa_of` → `transforms` |
| han (nhóm fact, `f.han.*`) | period | `f.han.tieu_han` → `f.period.minor_limit` |
| tam_phuong | trine | `tam_phuong_branches` → `trine_branches` |
| tam_hop | trine_palaces | |
| xung / xung_chieu | opposite | |
| dong_cung | same_palace | |
| giap / giap_cung | flank / flanking | fact type `giap_cung` → `flanking` |
| tuan_triet | voids | slug `tuan`, `triet` giữ |
| sat_tinh_hoi | malefic_convergence | |
| vcd / vcd_from | no_main_star / borrowed_from | |
| than_cu | body_palace | `is_than` → `is_body`, `cung_than` → `body_branch`, `cung_menh` → `life_branch` |
| menh_chu / than_chu | life_ruler / body_ruler | |
| ban_menh | nayin | |
| am_duong | yin_yang | `am_duong_nam` → `year_yin_yang` |
| can_chi / can / chi | stem_branch / stem / branch | `can_nam` → `year_stem`, `chi_nam` → `year_branch`… |
| thien_ban | center | `thien-ban.tsx` → `center-board.tsx` |
| trang_sinh | life_stage | |
| hien_tai | current | |
| trung / trung_dai_han | coincides / coincides_decade | |
| giai_doan (dau/giua/cuoi) | phase (early/middle/late) | |
| nhóm sao `luc_cat`, `luc_sat`, `dao_hoa`, `hinh_hao`, `cat_phu`, `khac` | six_auspicious, six_malefic, romance, punishment, minor_auspicious, other | `loc_ma` giữ (tên riêng) |

### Section và chủ đề
| Hiện tại | Mới |
|---|---|
| tong_quan | overview |
| cung.<cung> | palace.<cung> |
| chu_de.su_nghiep_tai_chinh / tinh_duyen_gia_dao / suc_khoe | topic.career_finance / love_family / health |
| hoi | ask |

### KB
| Hiện tại | Mới |
|---|---|
| `kb/cach_cuc/` | `kb/patterns/` |
| `kb/han/` (key `dai_han.*`, `tieu_han.*`, `han.huong_dan`, `sao.*`) | `kb/periods/` (key `decade.*`, `minor_limit.*`, `period.guide`, `period_star.*`) |
| `kb/nghe/` (key `nghe.*`) | `kb/careers/` (`career.*`) |
| `kb/phu/` | `kb/verses/` |
| `kb/than_the/` (key `than_the.*`) | `kb/body/` (`body.*`) |
| `kb/to_hop/` (key `to_hop.*`) | `kb/combos/` (`combo.*`) |
| `kb/tu_hoa/` | `kb/transformations/` |
| key `cung.<cung>` | `palace.<cung>` |
| key `sao.<sao>` (star_general) | `star.<sao>` |
| key `cach.<rule>` (name_key, note_key) | `pattern.<rule>` |
| key `han_sao.<sao>` | `period_star.<sao>` |

### DSL rule (`engine/src/tuvi_engine/rules/*.yaml`)
| Hiện tại | Mới |
|---|---|
| tam_phuong_has_any / _all | trine_has_any / _all |
| doi_cung_has_any | opposite_has_any |
| tuan_triet_on | void_on |
| is_vcd / is_than | no_main_star / is_body |
| moi_cung_mot | one_per_palace |

### API, prompt, reviewer
| Hiện tại | Mới |
|---|---|
| cong_viec / moi_quan_he / cau_hoi | occupation / relationship / question |
| nhiem_vu / cung_trong_tam / nguoi_xem | task / focus_palace / viewer |
| gioi_tinh / tuoi_am / nam_xem / gioi_han | gender / lunar_age / view_year / limits |
| reviewer: can_cu / nhat_quan / cu_the / giong_an_toan / du_tang | grounding / consistency / specificity / tone_safety / coverage |

### Giá trị enum cấu trúc
| Hiện tại | Mới |
|---|---|
| Star.kind `chinh` / `phu` | `main` / `minor` |
| polarity `tot` / `xau` | `good` / `bad` |
| input `region` `bac` / `nam` | `north` / `south` |
| input `ty_muon` | `late_rat_hour` |
| effect `tang` / `giam` | `raise` / `lower` |
| `thuan_nghich` `thuan_ly` / `nghich_ly` | `yin_yang_harmony` `concordant` / `discordant` |
| `cuc.so` | `cuc.number` (`cuc` giữ, tên riêng) |
| fact `giai_doan` `dau` / `giua` / `cuoi` | `phase` `early` / `middle` / `late` |

Giữ: ngũ hành (`kim`, `moc`, `thuy`, `hoa`, `tho`), mã đắc tính (`M V D B H`), địa chi, thiên can.

### Route web
| Hiện tại | Mới |
|---|---|
| `/la-so` | `/chart` |
| `/da-luu` | `/saved` |

### Bổ sung khi thực hiện (2026-11-17)
Tên bảng trên chưa có, đặt trong lúc làm plan (ledger `Ruling:`):

| Hiện tại | Mới | Chỗ |
|---|---|---|
| `thien_ban` `cuc.so`, palace `dai_han` / `tieu_han` | `cuc.number`, `decade_start` / `minor_limit_branch` | chart JSON |
| tz table `bac` / `nam` | `north` / `south` | `data/vn_tz_history.yaml` |
| glossary kind `trang_sinh`, `cach` | `life_stage`, `pattern` | `kb/glossary.yaml` |
| subject `am_duong`, `ban_menh`, `can_chi_year` | `yin_yang`, `nayin`, `stem_branch_year` | context gửi model |
| fact id `f.<cung>.giap`, `.vcd`, `.sat_hoi` | `.flank`, `.no_main_star`, `.malefic_convergence` | facts |
| field fact `thang`, `hoa`, `trung`, `chinh` | `month`, `transformation`, `coincides`, `main` | facts |
| payload model `co_thu`, `nhom` | `verses`, `group` (nhãn chữ) | prompt p19 |
| query `cong_viec`, `moi_quan_he` | `occupation`, `relationship` (parser vẫn nhận tên cũ) | URL lá số |
| facts API `to_hop` | `combos` | `/v1/facts` |
| DSL `giap`, `tuan_triet`, `dong_cung`, `o_cung {cung}`, `hoa_of` | `flank`, `void`, `same_palace`, `in_palace {palace}`, `transforms` | rule, KB `when` |
| DSL `moi_cung_mot {cung: tam_hop\|lien_ke}`, `where: tam_phuong` | `one_per_palace {palaces: trine\|adjacent}`, `where: trine` | rule, KB `when` |
| reviewer r3 | r4 (đổi tên field điểm) | `tools/review_reports.py` |

Giữ nguyên, ngoài bảng: field output model `co_thu`, `summary_one_line`, `verse_id` và sự kiện SSE; `dao_hoa` (id sao Đào Hoa; chỉ nhóm sao đổi thành `romance`); note key rule (`dong_cung`, `tuan_triet`, `luc_sat`, `hinh_hao`).

## Hệ quả
- Engine, frontend, KB và tools phải đổi cùng một đợt. `ENGINE_VERSION`, `KB_VERSION` và `PROMPT_VERSION` đều tăng, nên cache luận giải cũ mất hiệu lực.
- Prompt nhắc tên field (fact giap, tam_hop, luu_tu_hoa…): đổi theo, rồi chạy lại eval (khoảng $0.10) để chắc model không viết kém đi khi key chuyển sang tiếng Anh.
- Lá số đã lưu trong trình duyệt (`use-saved-charts`) lưu URL hoặc input: kiểm tra xem có dính route cũ không.
