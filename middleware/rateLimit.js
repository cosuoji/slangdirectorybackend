import rateLimit from "express-rate-limit";

// Basic limiter for auth endpoints
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 5,
  message: "Too many attempts, try again later."
});
