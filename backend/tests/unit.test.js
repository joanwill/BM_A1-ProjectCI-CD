import test from "node:test";
import assert from "node:assert/strict";

// Simple unit: pure function example
function sum(a, b) { return a + b; }

test("sum adds numbers", () => {
  assert.equal(sum(1, 2), 3);
});
