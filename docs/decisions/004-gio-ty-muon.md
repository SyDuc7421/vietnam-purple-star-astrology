# 004 — Nhập giờ Tý muộn

- Trạng thái: **đã chọn** · 2026-10-22

SPEC §5.2 chốt "giờ Tý muộn (23:00–23:59) tính sang ngày hôm sau", nhưng input `hour` 0 = Tý gộp cả 23:00–00:59 nên không biết người dùng sinh trước hay sau nửa đêm.

**Chọn:** thêm trường `ty_muon: bool` (URL `ty_muon=1`). Form tách giờ Tý thành hai lựa chọn "Tý sớm (00:00–00:59)" và "Tý muộn (23:00–23:59)". Engine cộng 1 ngày vào ngày dương trước khi đổi lịch; thiên bàn vẫn hiển thị ngày như giấy tờ, `meta.normalized.solar` ghi ngày đã dùng để tính.

Ghi chú: tuvidaiviet.com cũng sang ngày âm hôm sau nhưng giữ can chi ngày/giờ của ngày cũ (docs/decisions/005). Không ảnh hưởng vị trí sao.
