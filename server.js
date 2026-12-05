import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Backend එකේ Hardcode කරපු App Links 10
const HUB_APPS = [
  "https://miy-1-7f62e38edf99.herokuapp.com",
  "https://miy-2-f0e2b58424c5.herokuapp.com",
  "https://miy-3-14860214841f.herokuapp.com",
  "https://miy-4-31954e38cdf9.herokuapp.com",
  "https://miy-5-405d853eecf8.herokuapp.com",
  "https://miy-6-1aa73bdf1389.herokuapp.com",
  "https://miy-7-25dda6573dc7.herokuapp.com",
  "https://miy-8-7f11677e04e5.herokuapp.com",
  "https://miy-9-4f640b6f64a4.herokuapp.com",
  "https://miy-10-e22c388b59cf.herokuapp.com"
];

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Frontend එකට Backend links ගන්න API endpoint එක
app.get("/api/hub-apps", (req, res) => {
  res.json({ apps: HUB_APPS });
});

app.listen(port, () => {
  console.log(`Hub panel running on port ${port}`);
});
