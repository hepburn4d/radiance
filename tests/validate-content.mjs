import fs from "node:fs";

const data = JSON.parse(fs.readFileSync(new URL("../data/content.json", import.meta.url), "utf8"));
const entries = [...data.setup, ...data.phases, ...data.topics];
const ids = new Set(entries.map(entry => entry.id));
const errors = [];

if (data.setup.length !== 5) errors.push("Expected five setup entries.");
if (data.phases.length !== 8) errors.push("Expected eight phase entries.");
if (new Set(entries.map(entry => entry.id)).size !== entries.length) errors.push("Content IDs must be unique.");

for (const entry of entries) {
  if (!entry.id || !entry.title || !entry.summary || !entry.pages) errors.push("Missing required metadata: " + (entry.id || "unknown"));
  if (entry.type === "setup" && (!Array.isArray(entry.steps) || !entry.steps.length)) errors.push("Setup entry has no steps: " + entry.id);
  if (entry.steps && !entry.steps.length) errors.push("Empty steps array: " + entry.id);
  if (entry.body && !entry.body.length) errors.push("Empty body array: " + entry.id);
  for (const related of entry.related || []) if (!ids.has(related)) errors.push("Unknown related reference " + related + " from " + entry.id);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Content validation passed: " + data.setup.length + " setup entries, " + data.phases.length + " phases, " + data.topics.length + " topics.");
}