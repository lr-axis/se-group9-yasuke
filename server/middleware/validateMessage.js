/**
 * Middleware: runs before the controller.
 * Rejects empty, non-text or overly long messages with a friendly 400.
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 */
export function validateMessage(req, res, next) {
  const { message, state } = req.body || {};
  if (typeof message !== "string" || message.trim() === "") {
    return res.status(400).json({ error: "Please type a message." });
  }
  if (message.length > 300) {
    return res.status(400).json({ error: "Please keep your message under 300 characters." });
  }
  if (state !== undefined && (typeof state !== "object" || state === null || Array.isArray(state))) {
    return res.status(400).json({ error: "Invalid conversation state." });
  }
  next();
}
