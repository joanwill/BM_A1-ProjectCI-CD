import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import express from "express";

// We import the real app by creating and exporting it separately (for demo keep inline)
const app = express();
app.get("/health", (_req, res) => res.json({ ok: true }));

test("health endpoint returns ok", async () => {
  const response = await request(app).get("/health");
  assert.equal(response.statusCode, 200);
  assert.equal(response.body.ok, true);
});
