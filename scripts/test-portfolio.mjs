import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import contact from "../api/contact.js";

test("the build includes the résumé, sharing image and linked assets", () => {
  const html = readFileSync("dist/index.html", "utf8");
  for (const [, path] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
    assert.ok(readFileSync("dist" + path).length);
  }
  assert.equal(readFileSync("dist/Darshit-N-Resume.pdf").subarray(0, 4).toString(), "%PDF");
  assert.ok(readFileSync("dist/darshit-share.jpg").length);
});

test("contact checks configuration, validates input and confirms provider acceptance", async t => {
  // The test process uses dummy settings and a mock transport only.
  const transport = t.mock.method(globalThis, "fetch", async () => Response.json({ id: "mock" }));
  const fields = { name: "Test", email: "test@example.org", note: "Hello", id: crypto.randomUUID() };
  const response = {
    setHeader() {},
    status(code) { this.code = code; return this; },
    json(data) { return { code: this.code, ...data }; },
  };
  const call = (method, body) => contact({ method, body, headers: { "content-type": "application/json" } }, response);
  delete process.env.RESEND_API_KEY;
  assert.equal((await call("GET")).enabled, false);
  Object.assign(process.env, { RESEND_API_KEY: "mock", CONTACT_FROM: "from@example.org", CONTACT_TO: "to@example.org" });
  assert.equal((await call("GET")).enabled, true);
  assert.equal((await call("POST", { ...fields, note: "" })).code, 400);
  assert.equal(transport.mock.callCount(), 0);
  transport.mock.mockImplementationOnce(async () => new Response(null, { status: 403 }));
  assert.equal((await call("POST", fields)).accepted, false);
  assert.equal((await call("POST", fields)).accepted, true);
  const message = JSON.parse(transport.mock.calls[1].arguments[1].body);
  assert.equal(message.reply_to, fields.email);
  assert.deepEqual(message.to, ["to@example.org"]);
});
