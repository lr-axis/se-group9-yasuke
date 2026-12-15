/**
 * Vercel serverless entry: reuses the same Express app as local development.
 * @module api/index
 */
import { app } from "../server/server.js";
export default app;
