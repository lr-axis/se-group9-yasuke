import test from "node:test";
import assert from "node:assert/strict";
import { loadPersona, matchIntent, reply, meetsRequirements } from "../services/chatService.js";

const persona = loadPersona();
const first = () => 0; // always pick the first response, so tests are repeatable

test("expected input: recognises a known question", () => {
  assert.equal(matchIntent("Who are you?", persona.intents).id, "identity");
  assert.equal(matchIntent("How did you meet Nobunaga", persona.intents).id, "meeting_nobunaga");
});

test("unexpected input: nonsense gets an in-character fallback, not a crash", () => {
  const r = reply("asdfgh qwerty", {}, persona, first);
  assert.equal(r.matched, false);
  assert.ok(persona.fallback.includes(r.reply));
  assert.ok(r.suggest.length > 0);
});

test("locked topic: Honno-ji stays locked until enough has been learned", () => {
  const r = reply("tell me about honnoji", {}, persona, first);
  assert.equal(r.intent, "honnoji");
  assert.match(r.reply, /first/i);
});

test("unlocked topic: Honno-ji opens once knowledge is high enough", () => {
  const r = reply("tell me about honnoji", { knowledge: 3 }, persona, first);
  assert.match(r.reply, /Mitsuhide/);
  assert.ok(r.state.knowledge > 3);
});

test("state: answering adds knowledge and records the topic", () => {
  const r = reply("where are you from", {}, persona, first);
  assert.equal(r.state.knowledge, 1);
  assert.deepEqual(r.state.topics, ["origins"]);
});

test("persona: every suggestion leads somewhere (no dead ends)", () => {
  const all = [...persona.starterSuggestions, ...persona.intents.flatMap((i) => [...(i.suggest || []), ...(i.lockedSuggest || [])])];
  for (const s of all) assert.ok(matchIntent(s, persona.intents), `suggestion "${s}" matches no intent`);
});

test("requirements helper", () => {
  assert.equal(meetsRequirements({ knowledge: 2 }, { knowledge: 2 }), true);
  assert.equal(meetsRequirements({ knowledge: 2 }, {}), false);
});

test("persona: every era points at real intents, and every intent has an era", () => {
  const ids = new Set(persona.intents.map((i) => i.id));
  const inEra = new Set(persona.eras.flatMap((e) => e.intents));
  for (const id of inEra) assert.ok(ids.has(id), `era lists unknown intent "${id}"`);
  for (const id of ids) if (id !== "identity") assert.ok(inEra.has(id), `intent "${id}" belongs to no era`);
});

test("regression (T18): unscripted questions reach the right intent", () => {
  // "hi" used to match the start of "him", so this got a greeting instead of Honno-ji
  assert.equal(reply("Why did Mitsuhide betray him?", { knowledge: 3 }, persona, first).intent, "honnoji");
  // the macron in Honnō-ji used to be stripped as punctuation, so nothing matched
  assert.equal(reply("What happened at Honnō-ji?", { knowledge: 3 }, persona, first).intent, "honnoji");
});

test("trust: the home topic stays locked until trust is earned", () => {
  const locked = reply("do you miss home", {}, persona, first);
  assert.match(locked.reply, /stranger/);

  const unlocked = reply("do you miss home", { trust: 1 }, persona, first);
  assert.doesNotMatch(unlocked.reply, /stranger/);
});