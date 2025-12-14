import { RateLimiterRedis } from "rate-limiter-flexible";
import Redis from "ioredis";

const redisClient = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const maxRequestsByIP = 20;
const maxRequestsByEmail = 5;

// Rate limiter for IP addresses
export const rateLimiterIp = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: "rate_limit_ip",
  points: maxRequestsByIP,
  duration: 3600, // 1 hour
  blockDuration: 3600,
});

// Rate limiter for email addresses
export const rateLimiterEmail = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: "rate_limit_email",
  points: maxRequestsByEmail,
  duration: 3600, // 1 hour
  blockDuration: 3600,
});
