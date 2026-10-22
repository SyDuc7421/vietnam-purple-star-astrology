// Giới hạn tần suất gọi AI theo IP (SPEC §9: chống đốt token). Bộ nhớ trong tiến trình — đủ cho một instance.
const WINDOW_MS = 10 * 60_000;
const MAX_CALLS = Number(process.env.INTERPRET_RATE_LIMIT ?? 20);

const hits = new Map<string, number[]>();

export function allowCall(ip: string, now = Date.now()) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_CALLS) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}
