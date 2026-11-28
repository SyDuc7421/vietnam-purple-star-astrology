// Adapter LLM (SPEC §7.4): OpenAI Responses API + structured output (json_schema, strict).
// Đổi provider = viết adapter khác cùng chữ ký complete().

export type Message = { role: "system" | "user" | "assistant"; content: string };

export type LlmConfig = { apiKey: string; model: string; temperature?: number; baseUrl: string };

export function llmConfig(): LlmConfig | null {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;
  const t = process.env.OPENAI_TEMPERATURE;
  return {
    apiKey,
    model: process.env.OPENAI_MODEL ?? "gpt-6-luna",
    // Một số model không nhận temperature: chỉ gửi khi cấu hình (SPEC: ≤ 0.3)
    ...(t && { temperature: Math.min(Number(t), 0.3) }),
    baseUrl: process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1",
  };
}

export class LlmError extends Error {}

type ResponsesBody = {
  status?: string;
  output?: { type: string; content?: { type: string; text?: string }[] }[];
  usage?: { input_tokens?: number; output_tokens?: number };
  error?: { message?: string } | null;
};

export async function complete(cfg: LlmConfig, messages: Message[], schema: object, name: string): Promise<string> {
  const res = await fetch(`${cfg.baseUrl}/responses`, {
    method: "POST",
    headers: { authorization: `Bearer ${cfg.apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: cfg.model,
      input: messages,
      ...(cfg.temperature !== undefined && { temperature: cfg.temperature }),
      text: { format: { type: "json_schema", name, schema, strict: true } },
    }),
    // Bài luận dài, không giới hạn số đoạn; 180 giây từng hết giờ ở lá dài khi API chậm (eval6, eval18)
    signal: AbortSignal.timeout(Number(process.env.OPENAI_TIMEOUT_MS) || 300_000),
  });
  const body = (await res.json().catch(() => null)) as ResponsesBody | null;
  if (!res.ok || !body) throw new LlmError(`OpenAI ${res.status}: ${body?.error?.message ?? "không đọc được phản hồi"}`);
  const text = body.output
    ?.filter((o) => o.type === "message")
    .flatMap((o) => o.content ?? [])
    .filter((c) => c.type === "output_text")
    .map((c) => c.text ?? "")
    .join("");
  if (!text) throw new LlmError(`OpenAI trả rỗng (status ${body.status})`);
  // Đo chi phí (docs/open-questions.md AI3): token vào/ra mỗi lần gọi
  console.info(`[llm] ${cfg.model} ${name}: ${body.usage?.input_tokens ?? "?"} vào, ${body.usage?.output_tokens ?? "?"} ra`);
  return text;
}
