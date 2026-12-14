import test from "node:test";
import assert from "node:assert/strict";
process.env.NODE_ENV = "test";
const { app } = await import("../server.js");

const server = app.listen(0);
const base = `http://localhost:${server.address().port}/api`;
test.after(() => server.close());

test("GET /api/figure returns the greeting and suggestions", async () => {
  const r = await fetch(`${base}/figure`);
  assert.equal(r.status, 200);
  const body = await r.json();
  assert.equal(body.name, "Yasuke");
  assert.ok(body.suggest.length > 0);
});

test("POST /api/chat answers a message", async () => {
  const r = await fetch(`${base}/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: "who are you" }) });
  assert.equal(r.status, 200);
  assert.equal((await r.json()).intent, "identity");
});

test("POST /api/chat rejects an empty message with 400", async () => {
  const r = await fetch(`${base}/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: "  " }) });
  assert.equal(r.status, 400);
});

test("POST /api/chat rejects a message over 300 characters with 400", async () => {
  const r = await fetch(`${base}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "a".repeat(301) }),
  });
  assert.equal(r.status, 400);
});

test("POST /api/chat rejects malformed state with 400", async () => {
  const r = await fetch(`${base}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "hello", state: [] }), // an array is not valid state
  });
  assert.equal(r.status, 400);
});