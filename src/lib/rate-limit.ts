const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

const ipBuckets = new Map<string, number[]>();
let lastSweepAt = Date.now();

function sweepExpired(now: number): void {
  if (now - lastSweepAt < 60_000) return;
  lastSweepAt = now;

  for (const [ip, timestamps] of ipBuckets.entries()) {
    const valid = timestamps.filter((ts) => now - ts < WINDOW_MS);
    if (valid.length === 0) {
      ipBuckets.delete(ip);
    } else {
      ipBuckets.set(ip, valid);
    }
  }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  sweepExpired(now);

  const existing = ipBuckets.get(ip) ?? [];
  const valid = existing.filter((ts) => now - ts < WINDOW_MS);

  if (valid.length >= MAX_REQUESTS) {
    const oldest = valid[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
    ipBuckets.set(ip, valid);
    return { allowed: false, retryAfterSeconds };
  }

  valid.push(now);
  ipBuckets.set(ip, valid);
  return { allowed: true, retryAfterSeconds: 0 };
}
