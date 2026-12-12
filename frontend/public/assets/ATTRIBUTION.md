# ATTRIBUTION — asset trang trí

Mọi asset trong thư mục này do dự án tự vẽ, lấy cảm hứng từ hiện vật/di sản chung. Không chứa file, logo hay text của tuvidaiviet.com hoặc site khác (SPEC §3.1, DESIGN §10).

| File | Nguồn cảm hứng | Cách làm |
|---|---|---|
| `animals/{mouse,buffalo,tiger,cat,dragon,snake,horse,goat}.svg` | con giáp (Mão là mèo ngồi), silhouette cắt giấy | ảnh sinh bằng Z-Image Turbo (Apache-2.0), vector hóa bằng vtracer; ảnh gốc, prompt, script ở `scripts/zodiac/` |
| `animals/{monkey,chicken,dog,pig}.svg` | con giáp, silhouette quay phải | tạm sinh bằng `scripts/ornaments.mjs` từ hình cơ bản, chờ thay bản Z-Image |
| `board-mask.svg`, `card-mask.svg` | khung lá số / ô cung giấy dó | tự vẽ |
| `profile-bg.svg` | hoa văn góc, khung mây, chữ 大越 (Đại Việt) làm watermark trang trí | tự vẽ |
| `button-bg.svg` | thẻ bài kim nhũ | tự vẽ |
| `hero-bg.svg` | núi đá vôi (Tràng An, Hạ Long) viền kim nhũ, chân chìm trong sương | sinh bằng `scripts/ornaments.mjs` |
| `clouds/cloud-{1,2,3,4}.png` | mây cuộn (tường vân) trong trang trí Á Đông | cắt từ ảnh tạo bằng Recraft (AI); `cloud-1` thu về rộng 640px |
| `feature-bg.svg` | sóng vảy cá (seigaiha) nhạt dần lên trên, mây cuộn | sinh bằng `scripts/ornaments.mjs` |
| `stars/*.avif` | 14 chính tinh nhân cách hóa | tự vẽ |
| `trong_dong_dong_son.svg` | mặt trống đồng Đông Sơn (mặt trời 14 cánh, chim Lạc, vành người/thú) | vector; metadata C2PA ghi tạo/chỉnh trong Recraft (AI) |
| `trong-dong-mask.svg` | — | sinh tự động từ `trong_dong_dong_son.svg` (đảo sáng/tối thành alpha mask, bỏ metadata, làm tròn toạ độ 0.1) |
