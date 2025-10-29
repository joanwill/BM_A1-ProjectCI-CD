import express from "express";
import cors from "cors";
import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const app = express();
app.use(cors());
app.use(express.json());

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY || SUPABASE_SERVICE_ROLE_KEY);

app.get("/health", (_req, res) => res.json({ ok: true }));

// Example proxy route: list rows from a 'items' table
app.get("/api/items", async (_req, res) => {
  const { data, error } = await supabase.from("items").select("*").limit(10);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ data });
});

// Example: insert item
app.post("/api/items", async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "name required" });
  const { data, error } = await supabase.from("items").insert({ name }).select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({ data });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
