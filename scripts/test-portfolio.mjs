import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("the build includes the résumé, sharing image and linked assets", () => {
  const html = readFileSync("dist/index.html", "utf8");
  for (const [, path] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
    assert.ok(readFileSync("dist" + path).length);
  }
  assert.equal(readFileSync("dist/Darshit-N-Resume.pdf").subarray(0, 4).toString(), "%PDF");
  assert.ok(readFileSync("dist/darshit-share.jpg").length);
});
