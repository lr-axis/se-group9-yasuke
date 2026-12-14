/**
 * Services: the conversation logic. No Express in here, so it can be tested on its own.
 * Flow (Ben Gorman's 26 Nov diagram): check our own JSON first -> suitable response?
 *   yes -> return it; no -> our own in-character fallback (optional LLM extension later, via Express only).
 */
import { readFileSync } from "node:fs";

/**
 * Loads the persona JSON from disk.
 * @param {string} [path] defaults to data/persona.json next to the server
 * @returns {object} the persona: figure, greeting, intents, fallback
 */
export function loadPersona(path = new URL("../data/persona.json", import.meta.url)) {
  return JSON.parse(readFileSync(path, "utf8"));
}

/**
 * Lower-cases a message and strips punctuation so matching is forgiving.
 * @param {string} text
 * @returns {string}
 */
export function normalise(text) {
  const plain = text.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // "Honnō-ji" -> "Honno-ji"
  return ` ${plain.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim()} `;
}

/**
 * Finds the intent whose patterns best match the message.
 * Matching is hidden behind this one function (information hiding, week 10),
 * so a smarter algorithm can replace it without touching anything else.
 * @param {string} message what the user typed
 * @param {object[]} intents the persona's intents
 * @returns {object|null} the best intent, or null if nothing matched
 */
export function matchIntent(message, intents) {
  const text = normalise(message);
  let best = null;
  let bestScore = 0;
  for (const intent of intents) {
    const score = intent.patterns.reduce(
            // whole words only, so the pattern "hi" no longer matches "him" or "history"
      (sum, p) => (text.includes(` ${p} `) ? sum + p.split(" ").length : sum),
      0
    );
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  return best;
}

/**
 * Checks whether the conversation state meets an intent's requirements.
 * @param {object} requires e.g. { knowledge: 2 }
 * @param {object} state current state, e.g. { knowledge: 1 }
 * @returns {boolean}
 */
export function meetsRequirements(requires = {}, state = {}) {
  return Object.entries(requires).every(([key, min]) => (state[key] ?? 0) >= min);
}

/**
 * Builds Yasuke's reply to a message and the updated conversation state.
 * @param {string} message
 * @param {object} state e.g. { knowledge: 1, topics: ["origins"] }
 * @param {object} persona loaded persona JSON
 * @param {() => number} [random] injectable for tests
 * @returns {{ reply: string, suggest: string[], state: object, matched: boolean, intent: string|null }}
 */
export function reply(message, state, persona, random = Math.random) {
  const pick = (arr) => arr[Math.floor(random() * arr.length)];
  const intent = matchIntent(message, persona.intents);

  if (!intent) {
    return { reply: pick(persona.fallback), suggest: persona.starterSuggestions, state, matched: false, intent: null };
  }
  if (!meetsRequirements(intent.requires, state)) {
    return { reply: intent.locked, suggest: intent.lockedSuggest || persona.starterSuggestions, state, matched: true, intent: intent.id };
  }

  const newState = { ...state, topics: [...new Set([...(state.topics || []), intent.id])] };
  for (const [key, change] of Object.entries(intent.effects || {})) {
    newState[key] = (newState[key] ?? 0) + change;
  }
  return { reply: pick(intent.responses), suggest: intent.suggest || [], state: newState, matched: true, intent: intent.id };
}
