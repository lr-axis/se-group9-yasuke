/**
 * Routes: which endpoints exist.
 * GET  /api/figure  -> who the figure is, greeting and first suggestions
 * POST /api/chat    -> send a message, get Yasuke's reply
 */
import { Router } from "express";
import { getFigure, postChat } from "../controllers/chatController.js";
import { validateMessage } from "../middleware/validateMessage.js";

const router = Router();
router.get("/figure", getFigure);
router.post("/chat", validateMessage, postChat);
export default router;
