import { RateLimiterRedis } from "rate-limiter-flexible";
import Redis from "ioredis";

const redisClient = new Redis(process.env.REDIS_URL!);

const maxRequestsPerMinute = 5;
const maxRequestsPerHour = 50;

export const rateLimiterMinute = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: "rate_limit_minute",
  points: maxRequestsPerMinute,
  duration: 60, // Per 60 seconds
});

export const rateLimiterHour = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: "rate_limit_hour",
  points: maxRequestsPerHour,
  duration: 60 * 60, // Per 1 hour
});