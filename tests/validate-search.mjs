import assert from "node:assert/strict";
import fs from "node:fs";
import { searchRules } from "../js/content-search.js";

const content = JSON.parse(fs.readFileSync(new URL("../data/content.json", import.meta.url), "utf8"));
const entries = [...content.phases, ...content.topics].map(entry => ({
  ...entry,
  category: entry.type === "phase" ? "phase" : "concept",
  keywords: [entry.title, entry.summary, entry.pages, ...(entry.steps || []), ...(entry.body || []), ...(entry.related || [])]
}));

assert.ok(searchRules(entries, "travel").some(entry => entry.id === "explore" || entry.id === "travel"));
assert.ok(searchRules(entries, "Resistance track").length > 0);
assert.equal(searchRules(entries, "Action Set", "phase")[0].id, "action-set");
assert.equal(searchRules(entries, "Growth and XP")[0].id, "growth");
assert.equal(searchRules(entries, "definitely-no-such-term").length, 0);

console.log("Rules search validation passed.");
