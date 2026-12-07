/**
 * Controllers: what each endpoint does with the request and response.
 * The conversation logic itself lives in services/chatService.js.
 */
import { loadPersona, reply } from "../services/chatService.js";

const persona = loadPersona();

/** GET /api/figure */
export function getFigure(req, res) {
  res.json({
    ...persona.figure,
    greeting: persona.greeting,
    suggest: persona.starterSuggestions,
    eras: persona.eras || [],
  });
}

/** POST /api/chat  body: { message: string, state?: object } */
export function postChat(req, res) {
  const { message, state = {} } = req.body;
  try {
    res.json(reply(message, state, persona));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong on our side. Please try again." });
  }
}
