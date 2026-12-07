const express = require("express");
const Database = require("better-sqlite3");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const db = new Database(path.join(__dirname, "data", "survey.db"));
db.pragma("journal_mode = WAL");

db.exec(`
CREATE TABLE IF NOT EXISTS observations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  respondent_token TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  age_group TEXT NOT NULL,
  university TEXT NOT NULL,
  study_year TEXT NOT NULL,
  ai_tools TEXT NOT NULL,
  usage_frequency TEXT NOT NULL,
  purposes TEXT NOT NULL,
  time_saved TEXT NOT NULL,
  productivity_impact INTEGER NOT NULL,
  concerns TEXT NOT NULL,
  consent INTEGER NOT NULL CHECK(consent = 1)
);
`);

app.use(express.json({limit:"30kb"}));
app.use(express.static(path.join(__dirname, "public")));

const allowed = {
  age_group: ["Under 18","18–20","21–23","24–26","27 or older"],
  study_year: ["1st year","2nd year","3rd year","4th year","Master's","Other"],
  usage_frequency: ["Daily","Several times a week","Once a week","A few times a month","Rarely","Never"],
  time_saved: ["A lot","Somewhat","A little","Not at all","I do not use AI"],
  concerns: ["Incorrect information","Overdependence on AI","Academic integrity / plagiarism","Privacy and data security","Bias","No major concerns"]
};
const validChoice = (key, value) => allowed[key].includes(value);
const insert = db.prepare(`
INSERT INTO observations
(respondent_token, created_at, age_group, university, study_year, ai_tools,
 usage_frequency, purposes, time_saved, productivity_impact, concerns, consent)
VALUES (@respondent_token, @created_at, @age_group, @university, @study_year, @ai_tools,
 @usage_frequency, @purposes, @time_saved, @productivity_impact, @concerns, 1)
`);

app.post("/api/survey", (req, res) => {
  const b = req.body || {};
  const required = ["respondentToken","age_group","university","study_year","ai_tools",
    "usage_frequency","purposes","time_saved","productivity_impact","concerns"];
  if (required.some(k => b[k] === undefined || b[k] === null || b[k] === "")) {
    return res.status(400).json({error:"Please complete all required fields."});
  }
  if (typeof b.respondentToken !== "string" || !/^[a-f0-9-]{20,80}$/i.test(b.respondentToken)) {
    return res.status(400).json({error:"Invalid respondent token. Refresh the page and try again."});
  }
  if (!validChoice("age_group", b.age_group) || !validChoice("study_year", b.study_year) ||
      !validChoice("usage_frequency", b.usage_frequency) || !validChoice("time_saved", b.time_saved) ||
      !validChoice("concerns", b.concerns)) {
    return res.status(400).json({error:"One or more answers are invalid."});
  }
  if (typeof b.university !== "string" || b.university.trim().length < 2 || b.university.trim().length > 120) {
    return res.status(400).json({error:"Enter a valid university name (2–120 characters)."});
  }
  if (!Array.isArray(b.ai_tools) || !b.ai_tools.length || b.ai_tools.length > 8 ||
      b.ai_tools.some(x => !["ChatGPT","Google Gemini","Microsoft Copilot","Claude","Perplexity","Other","I do not use AI"].includes(x))) {
    return res.status(400).json({error:"Select at least one valid AI tool."});
  }
  if (!Array.isArray(b.purposes) || !b.purposes.length || b.purposes.length > 8 ||
      b.purposes.some(x => !["Understanding topics","Writing and editing","Research and summarizing","Programming","Translation","Preparing presentations","Solving practice problems","Other"].includes(x))) {
    return res.status(400).json({error:"Select at least one valid purpose."});
  }
  const impact = Number(b.productivity_impact);
  if (!Number.isInteger(impact) || impact < 1 || impact > 5 || b.consent !== true) {
    return res.status(400).json({error:"Please provide a 1–5 rating and confirm consent."});
  }
  try {
    insert.run({
      respondent_token: b.respondentToken,
      created_at: new Date().toISOString(),
      age_group: b.age_group,
      university: b.university.trim(),
      study_year: b.study_year,
      ai_tools: JSON.stringify(b.ai_tools),
      usage_frequency: b.usage_frequency,
      purposes: JSON.stringify(b.purposes),
      time_saved: b.time_saved,
      productivity_impact: impact,
      concerns: b.concerns
    });
    res.json({ok:true, message:"Thank you. Your anonymous response has been recorded."});
  } catch (e) {
    if (String(e.code).includes("SQLITE_CONSTRAINT")) {
      return res.status(409).json({error:"A response has already been submitted from this browser."});
    }
    console.error(e);
    res.status(500).json({error:"Could not save your response. Please try again later."});
  }
});

app.get("/api/stats", (req,res) => {
  const total = db.prepare("SELECT COUNT(*) AS n FROM observations").get().n;
  const avg = db.prepare("SELECT ROUND(AVG(productivity_impact),2) AS value FROM observations").get().value;
  const group = (sql) => db.prepare(sql).all();
  res.json({
    total, averageImpact: avg || 0,
    frequency: group("SELECT usage_frequency AS label, COUNT(*) AS count FROM observations GROUP BY usage_frequency ORDER BY count DESC"),
    tools: group("SELECT value AS label, COUNT(*) AS count FROM observations, json_each(observations.ai_tools) GROUP BY value ORDER BY count DESC"),
    timeSaved: group("SELECT time_saved AS label, COUNT(*) AS count FROM observations GROUP BY time_saved ORDER BY count DESC"),
    concerns: group("SELECT concerns AS label, COUNT(*) AS count FROM observations GROUP BY concerns ORDER BY count DESC"),
    years: group("SELECT study_year AS label, COUNT(*) AS count FROM observations GROUP BY study_year ORDER BY count DESC")
  });
});

app.get("/api/export.csv", (req,res) => {
  const rows = db.prepare("SELECT id, created_at, age_group, university, study_year, ai_tools, usage_frequency, purposes, time_saved, productivity_impact, concerns FROM observations ORDER BY id").all();
  const headers = ["obs_id","created_at","age_group","university","study_year","ai_tools","usage_frequency","purposes","time_saved","productivity_impact","concerns"];
  const esc = v => `"${String(v ?? "").replace(/"/g,'""')}"`;
  const lines = [headers.join(","), ...rows.map(r => [
    r.id,r.created_at,r.age_group,r.university,r.study_year,r.ai_tools,r.usage_frequency,
    r.purposes,r.time_saved,r.productivity_impact,r.concerns
  ].map(esc).join(","))];
  res.setHeader("Content-Type","text/csv; charset=utf-8");
  res.setHeader("Content-Disposition",'attachment; filename="ai_usage_dataset.csv"');
  res.send("\uFEFF" + lines.join("\n"));
});

app.listen(PORT, () => console.log(`AI research survey running at http://localhost:${PORT}`));
