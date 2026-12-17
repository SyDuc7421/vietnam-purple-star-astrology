# Chi phí API cho 1 lần luận giải toàn bộ lá số (2026-12-17)

## Cách đo

- "Toàn bộ lá số" gồm 19 section (overview, 12 cung, current_decade, yearly, monthly và 3 topic), không tính `ask`.
- **Input:** dựng context thật bằng engine cho 3 lá mẫu (1994-04-23, 1988-11-02, 2002-04-24).
  - User message trung bình 757.7k ký tự cho mỗi lá. System prompt (`SYSTEM_PROMPT`, prompt.ts) là 17.9k ký tự mỗi lần gọi.
  - Đổi ra token theo tỉ lệ ~3 ký tự/token (tiếng Việt + JSON). Tỉ lệ này khớp log cũ: 15–26k input mỗi section.
  - Kết quả: ~366k token input mỗi lá, section `monthly` nặng nhất (~91k ký tự).
- **Output:** 7k token mỗi section, lấy trung bình log cũ 4.4–10k, đã gồm reasoning. Tổng 133k.
- **Retry:** nhân thêm ×1.2 (log cũ ghi retry 0.08–0.33 lần mỗi section). Tổng cuối là **~440k input + ~160k output**.
- **Cache:** system prompt (~136k token sau retry) là prefix chung nên được tính giá cached input.
- **Tỉ giá:** giả định 26,100 VNĐ/USD (VCB bán ra 15/10/2026 là 26,090). Chưa có số tháng 12.

## Kết quả

| Model | $/1M in / out | USD/lá | VNĐ/lá | VNĐ/lá (có cache) |
|---|---|---|---|---|
| **gpt-6-luna (hiện tại)** | 0.10 / 0.50 | 0.124 | **~3,200** | ~2,900 |
| GPT-4o mini | 0.15 / 0.60 | 0.162 | ~4,200 | ~4,000 |
| deepseek-flash (off-peak) | 0.15 / 0.60 | 0.162 | ~4,200 | ~3,700 |
| deepseek-flash (peak) | 0.30 / 1.20 | 0.323 | ~8,400 | ~7,400 |
| GPT-5 mini | 0.25 / 2.00 | 0.429 | ~11,200 | ~10,400 |
| GPT-5 | 1.25 / 10 | 2.145 | ~56,000 | ~52,000 |
| GPT-4.1 | 2.00 / 8.00 | 2.155 | ~56,200 | ~50,900 |
| GPT-6 Astra (tham chiếu) | 10 / 50 | 12.37 | ~323,000 | ~291,000 |

Lưu ý khi đọc bảng:

- Output chiếm khoảng 2/3 chi phí, vì giá output gấp 4–8 lần giá input.
- Các model reasoning (GPT-5, GPT-5 mini) có thể sinh nhiều token suy luận hơn luna, nên số thật có thể cao hơn bảng.
- GPT-4.1 và GPT-4o mini không reasoning, nên output thật có thể thấp hơn (~3–4k token mỗi section, chi phí giảm ~40%).
- Batch API của OpenAI giảm 50%, nhưng không dùng được cho luận giải tương tác (SSE).

## Hiệu suất / tốc độ

- **gpt-6-luna (đo thật):** mỗi section mất 50–143 giây.
  - Engine chỉ tốn <10ms; gần như toàn bộ thời gian là phần sinh của LLM.
  - Nếu gọi tuần tự, cả lá mất ~15–45 phút.
- **Các model khác:** chưa đo được vì container không có API key. Cũng không tìm được số tok/s đáng tin cho từng model; xem Artificial Analysis (https://artificialanalysis.ai/methodology).
  - Nguyên tắc chung: thời gian ≈ (output + reasoning token) / tốc độ sinh.
  - Model không reasoning (4o mini, 4.1) thường nhanh hơn rõ rệt ở cùng độ dài output.
- **Chất lượng tiếng Việt / bám facts:** chưa đo. Cách đo đề xuất:
  - Chạy cùng 3 lá mẫu qua từng model.
  - So sánh: tỉ lệ pass validator ở lần đầu, số retry, số claim bị loại, rồi đọc mù.

## Đổi model thì phải sửa gì

- **OpenAI cũ:** chỉ cần đổi `OPENAI_MODEL`.
  - Bỏ `OPENAI_REASONING_EFFORT` với 4.1/4o mini, vì hai model này không nhận tham số `reasoning`.
  - `json_schema` strict đều được hỗ trợ.
- **DeepSeek:** cần adapter `complete()` mới.
  - DeepSeek dùng Chat Completions + `response_format: json_object`, không có json_schema strict.
  - Hệ quả: validator sẽ bắt lỗi nhiều hơn, retry tăng và chi phí thật tăng theo.
  - Giờ off-peak (01:00–04:00 và 06:00–10:00 UTC, tức 08:00–11:00 và 13:00–17:00 giờ VN) không trùng hết giờ cao điểm người dùng.
- **Cache kết quả:** cache key đã gồm model, nên đổi model thì cache cũ sẽ miss toàn bộ.

## Kết luận

- Với giá hiện tại, **gpt-6-luna vẫn rẻ nhất** (~3,200đ/lá) và đã chạy ổn với schema strict.
- deepseek-flash chỉ ngang giá ở giờ off-peak; giờ peak đắt gấp ~2.6 lần, lại thêm chi phí viết adapter và rủi ro JSON.
- Các model OpenAI đời cũ đều đắt hơn: GPT-5 mini ~3.5 lần, GPT-5 / GPT-4.1 ~17 lần.
- Nếu cần nhanh hơn, đòn bẩy lớn nhất là giảm output (bỏ hoặc rút `claims.statement`, vì UI không hiển thị) và chạy song song các section, chứ không phải đổi model.

## Nguồn giá (bên thứ ba, cần đối chiếu trang giá chính thức trước khi quyết)

- gpt-6-luna:
  - https://tokencost.app/models/gpt-6-luna
  - https://compareaibots.com/gpt-6-luna-pricing/
  - https://www.eesel.ai/blog/gpt-6-luna-pricing
- OpenAI:
  - https://www.cloudzero.com/blog/openai-pricing/
  - https://www.morphllm.com/openai-api-pricing
  - https://apievangelist.com/2026/11/06/openai-api-pricing-what-every-model-costs-per-million-tokens/
- DeepSeek:
  - https://www.morphllm.com/deepseek-api
  - https://benchlm.ai/deepseek/api-pricing
  - https://dev.to/aitopupio/deepseek-api-pricing-in-2026-peak-vs-off-peak-math-50x-caching-real-cost-estimates-14ij
- Tỉ giá: https://stockbiz.vn/ty-gia
