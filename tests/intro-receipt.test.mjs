import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("both application receipt modes are manual-review only even if a legacy booking variable exists", () => {
  const receipt = read("app/call/page.js");
  assert.doesNotMatch(receipt, /NEXT_PUBLIC_BOOKING_URL|<iframe\b|Book a call/i);
  assert.match(receipt, /I will send you an invitation/);
  assert.match(receipt, /I reply with a few proposed times/);
});

test("intro starts through qualification, never direct receipt or scheduling", () => {
  const home = read("app/page.js");
  assert.equal((home.match(/href="\/apply\?intro=1"/g) || []).length, 2);
  assert.doesNotMatch(home, /href="\/call(?:\?|")/);
});
