const rateLimit = require("express-rate-limit");

const isDev = process.env.NODE_ENV !== "production";

// General API limiter (skipped entirely in development so local testing isn't blocked)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => isDev,
  message: { success: false, message: "Too many requests, please try again later" },
});

// Stricter limiter for auth routes (brute-force protection) - relaxed/skipped in development
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => isDev,
  message: { success: false, message: "Too many auth attempts, please try again later" },
});

module.exports = { apiLimiter, authLimiter };
