import { NextRequest, NextResponse } from "next/server";

interface RateLimiterOptions {
  requests: number;
  per: string; // e.g., "60s", "10m", "1h", "1d"
}

interface RateData {
  count: number;
  reset: number;
}

// In-memory store; note: in serverless environments like Vercel, this won't persist across instances.
// For production, consider using Redis or a distributed store for better accuracy.
const store = new Map<string, RateData>();

function parseDuration(per: string): number {
  const match = per.match(/^(\d+)([smhd])$/);
  if (!match) {
    throw new Error("Invalid 'per' format. Use formats like '60s', '10m', '1h', '1d'.");
  }
  const value = parseInt(match[1], 10);
  const unit = match[2];
  switch (unit) {
    case "s":
      return value * 1000;
    case "m":
      return value * 60 * 1000;
    case "h":
      return value * 3600 * 1000;
    case "d":
      return value * 86400 * 1000;
    default:
      throw new Error("Invalid unit in 'per'. Supported: s, m, h, d.");
  }
}

export function rateLimiter(options: RateLimiterOptions) {
  const durationMs = parseDuration(options.per);

  return async function limiter(req: NextRequest): Promise<NextResponse | undefined> {
    // Get client IP (handles proxies like Vercel)
    const ip = (req.headers.get("x-forwarded-for") as string)?.split(",")[0].trim() || req.headers.get("x-real-ip") as string || "unknown";

    const now = Date.now();
    let data = store.get(ip);

    if (data && now < data.reset) {
      if (data.count >= options.requests) {
        const retryAfter = Math.ceil((data.reset - now) / 1000);
        return NextResponse.json(
          { error: "Rate limit exceeded. Please try again later." },
          {
            status: 429,
            headers: {
              "X-RateLimit-Limit": options.requests.toString(),
              "X-RateLimit-Remaining": "0",
              "X-RateLimit-Reset": data.reset.toString(),
              "Retry-After": retryAfter.toString(),
            },
          }
        );
      }
      data.count += 1;
    } else {
      data = { count: 1, reset: now + durationMs };
      store.set(ip, data);
    }

    // Optional: Add rate limit headers to successful responses
    const remaining = options.requests - data.count;
    const retryAfter = Math.ceil((data.reset - now) / 1000);

    const response = NextResponse.next();
    response.headers.set("X-RateLimit-Limit", options.requests.toString());
    response.headers.set("X-RateLimit-Remaining", remaining.toString());
    response.headers.set("X-RateLimit-Reset", data.reset.toString());
    response.headers.set("Retry-After", retryAfter.toString());

    // Since we're not returning a new response here, but the middleware pattern expects undefined for pass-through
    return undefined;
  };
}