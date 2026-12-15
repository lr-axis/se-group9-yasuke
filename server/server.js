/**
 * Entry point for the Yasuke conversation API.
 * Starts Express, enables CORS for the React client and JSON request bodies,
 * applies basic security hardening (response headers, a 10 kb body cap and a
 * per-client rate limit) and mounts the chat routes under /api.
 */
import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chatRoutes.js";
import { securityHeaders, rateLimit } from "./middleware/security.js";

export const app = express();
app.disable("x-powered-by");
app.use(securityHeaders);
app.use(cors());
app.use(express.json({ limit: "10kb" }));
app.use("/api", rateLimit({ windowMs: 60_000, max: 60 }));
app.use("/api", chatRoutes);

const PORT = process.env.PORT || 4000;
if (process.env.NODE_ENV !== "test" && !process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Yasuke API running at http://localhost:${PORT}`));
}
