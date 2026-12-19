import { slidingWindowLimiter } from "@/lib/rate-limit";

export const allowCall = slidingWindowLimiter(Number(process.env.INTERPRET_RATE_LIMIT ?? 20), 10 * 60_000);
