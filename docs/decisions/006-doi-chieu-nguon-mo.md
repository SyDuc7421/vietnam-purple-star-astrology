# 006 — Đối chiếu thêm nguồn cho các điểm tranh cãi (E1, P14–P16, P18, R2)

- Trạng thái: **đã chốt phần lớn** ở docs/decisions/007 (còn 3 sao ngũ hành) · 2026-10-22
- Khi viết file này engine khớp tuvidaiviet 100% (golden). Các đề xuất "khác site" đã áp dụng ở 007, kèm `known_diffs` trong golden.

## Nguồn

| Ký hiệu | Nguồn | Loại |
|---|---|---|
| LST | doanguyen/lasotuvi (engine gốc, trước patch) | mã nguồn MIT |
| TVDV | tuvidaiviet.com (golden, docs/decisions/005) | site |
| IZ | [SylarLong/iztro](https://github.com/SylarLong/iztro) `src/data/heavenlyStems.ts`, `src/star/location.ts` (commit d05faec) | mã nguồn MIT, Trung Quốc |
| TA | [thaylinh/tuvi-api](https://github.com/thaylinh/tuvi-api) `engine/ZiWeiEngine.php` (f736ac4), phái mặc định "Trung Châu, Việt Nam phổ biến" | mã nguồn, không license — chỉ đọc |
| AX | [0xaldric/tuvi](https://github.com/0xaldric/tuvi) `tuvi.constants.ts` (f4f89e1) | mã nguồn, không license — chỉ đọc |
| TSK | tuvisonkhiem.vn — thư viện sao/cách cục | site tra cứu |
| TCTV | tracuutuvi.com — trang từng sao | site tra cứu |
| LYSO | lyso.vn — diễn đàn Lý số Việt Nam | thảo luận, có dẫn sách |

Lưu ý: các site tra cứu Việt Nam có thể chép lẫn nhau, nên số phiếu không hoàn toàn độc lập. Chưa đối chiếu trực tiếp sách gốc.

## P16 — Tứ Hóa năm Canh, Nhâm → **giữ (đã khớp)**

| Can | LST | TVDV | IZ | TA | AX |
|---|---|---|---|---|---|
| Canh (Khoa / Kỵ) | Thiên Đồng / Thái Âm | **Thái Âm / Thiên Đồng** | Thái Âm / Thiên Đồng | Thái Âm / Thiên Đồng | Thái Âm / Thiên Đồng |
| Nhâm (Khoa) | Thiên Phủ | **Tả Phù** | Tả Phù | Tả Phù | Tả Phù |

4/5 nguồn, gồm cả 2 nguồn Việt Nam và iztro, đồng ý với engine hiện tại. TA ghi các phái khác (Thư Mân, Bắc phái) dùng Canh: Khoa Thiên Phủ.

## P15 — Lưu Hà năm Đinh, Canh, Tân → **giữ, ghi rõ là theo Tử Vi Áo Bí**

| Can | Thái Thứ Lang (Tử Vi Đẩu Số Toàn Biên) = LST | **Việt Viêm Tử (Tử Vi Áo Bí) + câu phú = TVDV = engine** | Cách Ngũ Hành / Thiên Lương (Tử Vi Nghiêm Lý) |
|---|---|---|---|
| Đinh | Thìn | **Thân** | Thân |
| Canh | Thân | **Thìn** | Mão |
| Tân | Mão | **Mão** | Thìn |

7 can còn lại mọi nguồn trùng nhau. Nguồn: [LYSO — tranh cãi Lưu Hà Đinh, Canh](https://lyso.vn/xem-tu-vi/lai-mot-van-de-tranh-cai-trong-tu-vi-lan-nay-la-cach-an-luu-ha-voi-tuoi-dinh-va-canh-t102897/), [TSK — Lưu Hà](https://tuvisonkhiem.vn/thu-vien/sao/luu-ha/) (bảng 3 cách), [tracuulasotuvi — Lưu Hà](https://tracuulasotuvi.com/luu-ha.html) (theo cách Ngũ Hành). Diễn đàn không đi tới đồng thuận. IZ không có sao này.

## P18 — Cô Thần / Quả Tú năm Thìn → **đề xuất bỏ P18, trở lại Tị / Sửu**

| Nguồn | Năm Thìn: Cô Thần / Quả Tú |
|---|---|
| TVDV | **Thìn / Dần** (một mình) |
| LST, IZ, TA, TSK, nhiều blog ([TSK](https://tuvisonkhiem.vn/thu-vien/sao/co-than/), [tracuutuvi](https://tracuutuvi.com/sao-co-than.html), [tuvi.cohoc.net](https://tuvi.cohoc.net/bo-sao-co-than-qua-tu-trong-khoa-tu-vi-nid-6906.html)) | **Tị / Sửu** |

Quy tắc "Dần Mão Thìn: Cô Tị, Quả Sửu" được mọi nguồn khác ghi giống nhau, và TVDV cũng dùng đúng quy tắc này cho năm Dần, Mão. Việc chỉ riêng Thìn lệch khiến khả năng cao là lỗi bảng của TVDV. P18 được thêm vì người dùng chọn khớp site (2026-10-22). **Cần chốt lại.**

## P14 — Thiên Khôi / Thiên Việt năm Canh, Tân → **cần chốt, ba cách**

| Can | Câu phú Việt Nam "… Canh Tân phùng Mã Hổ" ([Tử Vi Chân Thuyên](https://phongthuyungdung.wordpress.com/2009/07/26/bai-gi%E1%BA%A3ng-t%E1%BB%AD-vi-chan-thuyen-11/), [tuvitinhquyet](http://tuvitinhquyet.blogspot.com/2012/11/thien-khoi-va-thien-viet-toan-thu.html), [thansohoconline](https://thansohoconline.com/sao-thien-khoi.html)) | IZ, TA (câu phú Trung Quốc "Giáp Mậu Canh ngưu dương, Lục Tân phùng mã hổ") | **TVDV = engine (P14)** |
|---|---|---|---|
| Canh | Khôi Ngọ, Việt Dần | Khôi Sửu, Việt Mùi | **Khôi Dần, Việt Ngọ** |
| Tân | Khôi Ngọ, Việt Dần | Khôi Ngọ, Việt Dần | **Khôi Dần, Việt Ngọ** |

Trong câu phú, con vật đứng trước là cung của Khôi (Giáp Mậu: Sửu; Bính Đinh: Hợi; Nhâm Quý: Mão — mọi nguồn và TVDV đều theo). Với Canh, Tân, TVDV đặt **ngược** Khôi/Việt so với cả hai câu phú. Đề xuất: theo câu phú Việt Nam (Canh, Tân: Khôi Ngọ, Việt Dần). Phần còn lại của P14 (Đinh, Mậu, Nhâm) mọi nguồn đều đồng ý với engine.

## E1 — Ngũ hành 14 phụ tinh lệch giữa LST và TVDV → **đề xuất theo đa số**

| Sao | LST | TVDV | TSK | TCTV | Đa số → đề xuất |
|---|---|---|---|---|---|
| Bát Tọa | Thủy | Mộc | Mộc | Mộc | **Mộc** (theo TVDV) |
| Hữu Bật | Thổ | Thủy | Thủy (Âm Thủy) | Thủy | **Thủy** (TVDV) |
| Tam Thai | Mộc | Thủy | — | Thủy | **Thủy** (TVDV) |
| Thiên Không | Thủy | Hỏa | Hỏa | Hỏa | **Hỏa** (TVDV) |
| Thiên Phúc | Hỏa | Thổ | Thổ (Áo Bí ghi Hỏa) | Thổ | **Thổ** (TVDV) |
| Trực Phù | Kim | Hỏa | Hỏa | Hỏa | **Hỏa** (TVDV) |
| Địa Võng | Thổ | Kim | Thổ ("có bảng ghi Kim") | Thổ | **Thổ** (giữ LST) |
| Thiên La | Thổ | Kim | Thổ ("có bảng ghi Kim") | Thổ | **Thổ** (giữ LST) |
| Thiên Khốc | Thủy | Kim | Thủy | Thủy | **Thủy** (giữ LST) |
| Hóa Khoa | Thủy | Mộc | — | Thủy | **Thủy** (giữ LST) |
| Hóa Quyền | Thủy | Mộc | — | Thủy | **Thủy** (giữ LST) |
| Phượng Các | Thổ | Mộc | Mộc đới Thổ | Thổ | chưa rõ (nghiêng **Thổ**) |
| Tử Phù | Kim | Hỏa | Hỏa | Kim | **hòa 2–2**, cần nguồn sách |
| LN Văn Tinh | Hỏa | Kim | — | — | **thiếu nguồn** |

Ngũ hành chỉ ảnh hưởng màu chữ sao và (M5) phần luận về ngũ hành, không đổi vị trí sao. Golden không so ngũ hành.

## R2 — Định nghĩa cách cục nhiều cách hiểu

| Cách cục | Engine đang dùng | Nguồn nói | Đề xuất |
|---|---|---|---|
| Tam Hóa Liên Châu | Lộc, Quyền, Khoa đều ở tam phương tứ chính Mệnh | Hai cách: (a) ba Hóa ở **3 cung liền nhau**, một cung là Mệnh/Thân; (b) **Khoa thủ Mệnh, Quyền ở Quan, Lộc ở Tài** ([LYSO](https://lyso.vn/xem-tu-vi/ban-luan-ve-tam-hoa-va-tam-hoa-lien-chau-t27856/), [tuvilyso.net](http://tuvilyso.net/forum/forum_posts.asp?TID=109), [sonchu.vn](https://sonchu.vn/nghien-cuu/tam-hoa-lien-chau-dem-hanh-phuc-toi-muc-do-nao-ma-lai-chi-xuat-hien-cho-tuoi-canh-va-at)). Cách đang dùng rộng hơn cả hai. | chọn (a) hoặc (b); có thể giữ bản rộng thành cách riêng "Tam Hóa hội Mệnh" |
| Lộc Mã Giao Trì | Thiên Mã + (Lộc Tồn/Hóa Lộc) trong tam phương Mệnh | Đồng cung, đối cung hoặc hội tam phương đều tính; tốt nhất ở Mệnh/Tài/Quan, kỵ sát tinh ([TSK](https://tuvisonkhiem.vn/thu-vien/cach-cuc/loc-ma-giao-tri/), [tuvichanco](https://khoahoc.tuvichanco.net/loc-ma-giao-tri-cach.html), [hocvienlyso](https://hocvienlyso.org/luan-ve-loc-ma-loc-ma-giao-tri-la-gi.html)) | **giữ** — khớp nguồn |
| Phủ Tướng Triều Viên | Phủ + Tướng trong tam phương, không đóng tại Mệnh | Phủ, Tướng ở Tài và Quan cùng chiếu Mệnh; nhiều nguồn yêu cầu **Mệnh Vô Chính Diệu**; kỵ sát, Kỵ, Tuần Triệt ([thaiam.vn](https://thaiam.vn/tu-vi-wiki/cach-cuc/phu-tuong-trieu-vien.html), [huyenthiencac](https://huyenthiencac.vn/cach-cuc-phu-tuong-trieu-vien/), [tuvivietnam — Vương Đình Chi](https://tuvivietnam.vn/vuong-dinh-chi-07-cach-cuc-luan-tuvivietnam/)) | **siết lại**: Phủ ở Tài/Quan, Tướng ở Quan/Tài, Mệnh Vô Chính Diệu; thêm modifier sát/Kỵ/Tuần Triệt |
| Nhật Nguyệt Tịnh Minh | Thái Dương và Thái Âm đều M/V/Đ trong tam phương | Cả hai **miếu vượng** và cùng chiếu/thủ Mệnh; cặp hay dẫn: Dương Thìn–Âm Tuất, Dương Tị–Âm Dậu ([thayungkhiem](https://thayungkhiem.vn/nhat-nguyet-tinh-minh), [horos](https://horos.vn/blog/post/nhat-nguyet-tinh-minh-la-gi-cach-cuc-am-duong-sang), [tracuulasotuvi](https://tracuulasotuvi.com/nhat-nguyet-tinh-minh.html)) | **siết lại**: chỉ M/V (bỏ Đ) |

**Ghi thêm (2026-12-19), Phủ Tướng Triều Viên:** rule hiện nhận mọi cung Mệnh, không đòi Mệnh Vô Chính Diệu; Mệnh Dần, Thân là bậc trên (Hán văn quyển 3). Đề xuất "siết lại" ở bảng R2 không còn áp dụng.

**Ghi thêm (2026-12-19), năm Nhâm:** bản Hán văn chép Hóa Khoa ở 府 (Thiên Phủ): 「壬梁紫府武宿是」 (quyển 2, 安身命例). Vẫn giữ Tả Phù theo 4/5 nguồn ở trên; 府 và 辅 đồng âm nên có thể là dị bản, chưa xác minh.
