/**
 * Security middleware for the Yasuke API, written without extra dependencies.
 */

/**
 * Sets conservative security headers on every response.
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 */
export function securityHeaders(req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  next();
}

/**
 * Builds a simple in-memory rate limiter: each client (by IP address) may make
 * at most `max` requests per `windowMs`; further requests get an in-character 429.
 * @param {{ windowMs: number, max: number }} options
 * @returns {import("express").RequestHandler}
 */
export function rateLimit({ windowMs, max }) {
  /** @type {Map<string, { count: number, resetAt: number }>} */
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip || "unknown";
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count > max) {
      return res.status(429).json({ error: "Slow down, traveller. Ask again in a moment." });
    }
    next();
  };
}
