# 007 — Các quyết định sau đối chiếu nguồn

- Trạng thái: **đã chốt** (người dùng, 2026-10-22) · dựa trên docs/decisions/006

## Lá số (engine)

| Mã | Quyết định | Thay đổi |
|---|---|---|
| P18 | **Bỏ** — Cô Thần / Quả Tú năm Thìn theo bảng truyền thống Tị / Sửu | Gỡ patch P18 trong `lasotuvi/App.py`. Golden năm Thìn (1976, 1988, 2000-02-05, 2012, 2024) ghi `known_diffs` vì tuvidaiviet đặt Thìn / Dần |
| P14 | Canh, Tân theo câu phú Việt Nam "Canh Tân phùng Mã Hổ": **Khôi Ngọ, Việt Dần** | `timThienKhoi`: Canh, Tân → Ngọ. Golden năm Canh, Tân (1930, 1990, 1991, 2000-02-05, 2011, 2020) ghi `known_diffs` vì tuvidaiviet đặt ngược Khôi / Việt |
| E1 (P7) | Ngũ hành theo đa số 4 nguồn | `stars.ELEMENT_OVERRIDE`: Bát Tọa Mộc, Hữu Bật Thủy, Tam Thai Thủy, Thiên Không Hỏa, Thiên Phúc Thổ, Trực Phù Hỏa. Giữ lasotuvi cho Địa Võng, Thiên La (Thổ), Thiên Khốc, Hóa Khoa, Hóa Quyền (Thủy). Phượng Các, Tử Phù, LN Văn Tinh: chưa đủ nguồn, tạm giữ lasotuvi |
| E2 | Lấy thêm lá số từ tuvidaiviet cho 3 ô đắc tính còn trống | 3 golden mới (1985-01-10, 1985-11-02, 1985-12-09; engine dò ngày giờ cho đúng vị trí): Thiên Phủ ở Thân **M**, Hóa Quyền ở Tuất **V**, Hóa Khoa ở Tị **Đ**. Bảng đắc tính bổ sung đã đủ mọi ô có thể gặp. Ngoài 3 ô này, 3 lá số khớp hoàn toàn |
| E3 | Năm sinh 1943–1975: **giữ bảng múi giờ IANA**, chấp nhận chưa có golden kiểm | Không đổi code |

Golden hiện có 39 lá số; `known_diffs` = các chỗ engine **cố ý** khác tuvidaiviet (P14, P18) hoặc nguồn gõ sai (Tuần 2017).

## Cách cục

| Mã | Quyết định |
|---|---|
| R2 | Siết **Phủ Tướng Triều Viên** theo Tử Vi Đẩu Số Toàn Thư tr.31: Mệnh an Dần/Thân, Phủ và Tướng ở Tài Bạch, Quan Lộc chầu về (không đóng tại Mệnh, Thiên Di); giảm khi gặp sát tinh, Hóa Kỵ, Tuần/Triệt. Siết **Nhật Nguyệt Tịnh Minh** theo tr.142: Thái Dương và Thái Âm đều miếu, vượng (bỏ đắc). |
| R2 | **Tam Hóa Liên Châu**: nhận **cả hai dạng** (xem dưới) — Lộc, Quyền, Khoa mỗi sao một cung, phủ đủ ba cung (primitive `moi_cung_mot`). Sách không nhắc. |
| R2 | **Lộc Mã Giao Trì**: giữ nghĩa rộng (Mã gặp Lộc Tồn hoặc Hóa Lộc trong tam phương); Mã và Lộc **đồng cung** thì thêm ghi chú "mạnh" (`tang`, primitive `dong_cung`) theo sách tr.47. |
| R1 | Duyệt rule + KB bằng **Reviewer Agent dựa trên prompt engineering** trước (M5), **chuyên gia kiểm lại sau** |

Tam Hóa Liên Châu — hai dạng có nguồn:
- **A, cùng Mệnh**: Mệnh, Tài Bạch, Quan Lộc mỗi cung một Hóa (Lộc, Quyền, Khoa) — [sonchu.vn](https://sonchu.vn/nghien-cuu/tam-hoa-lien-chau-dem-hanh-phuc-toi-muc-do-nao-ma-lai-chi-xuat-hien-cho-tuoi-canh-va-at) (dẫn Tử Vi Nghiệm Lý, Thiên Lương), [tuvilyso.net](http://tuvilyso.net/forum/forum_posts.asp?TID=109).
- **B, liên châu nhập Mệnh**: Huynh Đệ, Mệnh, Phụ Mẫu (ba cung liền nhau) mỗi cung một Hóa — sonchu.vn, [lyso.vn](https://lyso.vn/xem-tu-vi/ban-luan-ve-tam-hoa-va-tam-hoa-lien-chau-t27856/).

## AI, dữ liệu, nội dung

| Mã | Quyết định |
|---|---|
| AI1 | Model `gpt-6-luna`, cấu hình bằng env (`OPENAI_MODEL`, `OPENAI_REVIEW_MODEL`) để đổi sau — mẫu ở `frontend/.env.example` |
| AI2 | Postgres chạy bằng **Docker** khi dev (M5) |
| K2 | Nguồn tham khảo cho KB: ngoài sách, được tham khảo các site tử vi (ghi vào `sources`, không chép nguyên văn) |
| P3 | Đã xóa `frontend/public/assets/trong_dong.svg` (PNG bọc SVG, không dùng) |
