import { searchRules } from "./content-search.js";

const appRoot = document.getElementById("app");
const navRoot = document.getElementById("bottom-nav");
const DB_KEY = "radiance-campaign-v2";
const SETUP_KEY = "radiance-setup-progress-v1";
const BUILD = "Radiance · Companion";
let content = null;
let campaign = { active: null, games: [] };
let setupDone = [];
let ruleCategory = "all";

const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[c]);
const today = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
};
const source = pages => '<span class="source-ref">Rulebook · pp. ' + esc(pages) + '</span>';
const header = (kicker, title, desc) =>
  '<header class="page-header"><div class="page-kicker">' + esc(kicker) + '</div><h1>' + esc(title) +
  '</h1>' + (desc ? '<p class="muted-copy">' + esc(desc) + '</p>' : '') + '</header>';
const row = (url, title, desc, meta) =>
  '<a class="list-row" href="' + esc(url) + '"><span class="row-copy"><strong>' + esc(title) +
  '</strong><small>' + esc(desc || "") + '</small></span><span class="row-end">' +
  (meta ? '<small>' + esc(meta) + '</small>' : '') + '</span></a>';
const entries = () => [...content.phases, ...content.topics];
const findRule = id => entries().find(item => item.id === id);
const link = (url, label, cls) =>
  '<a class="' + esc(cls || "text-link") + '" href="' + esc(url) + '">' + esc(label) + '</a>';

function loadLocal() {
  try {
    const raw = JSON.parse(localStorage.getItem(DB_KEY) || "{}");
    campaign = {
      active: raw.active || null,
      games: Array.isArray(raw.games) ? raw.games : []
    };
  } catch {
    campaign = { active: null, games: [] };
  }
  try { setupDone = JSON.parse(localStorage.getItem(SETUP_KEY) || "[]"); }
  catch { setupDone = []; }
}
function saveLocal() {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(campaign));
    localStorage.setItem(SETUP_KEY, JSON.stringify(setupDone));
    return true;
  } catch {
    return false;
  }
}

async function migrateLegacyActive() {
  if (campaign.active || !("indexedDB" in window)) return;
  const legacy = await new Promise(resolve => {
    let request;
    try { request = indexedDB.open("radiance-companion", 1); }
    catch { resolve(null); return; }
    request.onerror = () => resolve(null);
    request.onsuccess = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("sessions")) { db.close(); resolve(null); return; }
      let read;
      try { read = db.transaction("sessions", "readonly").objectStore("sessions").get("active"); }
      catch { db.close(); resolve(null); return; }
      read.onsuccess = () => { const record = read.result || null; db.close(); resolve(record); };
      read.onerror = () => { db.close(); resolve(null); };
    };
  });
  if (!legacy) return;
  const phaseNames = ["Staging", "Action Set", "Engagement", "Darkness", "Explore", "Attack", "Defend", "Refresh"];
  const round = Math.max(1, Number(legacy.round) || 1);
  const phase = phaseNames[Number(legacy.phaseIndex)] || "Unknown phase";
  const undoCount = Array.isArray(legacy.history) ? legacy.history.length : 0;
  campaign.active = {
    id: "active", status: "in-progress",
    startedAt: String(legacy.createdAt || today()).slice(0, 10),
    finishedAt: null,
    luminary: legacy.player && legacy.player.luminary || "",
    profession: legacy.player && legacy.player.profession || "",
    shade: legacy.world && legacy.world.shade || "",
    difficulty: legacy.difficulty || "",
    customRating: null, companion: "", outcome: "",
    rounds: Math.max(0, round - 1),
    notes: "Migrated from the previous phase tracker at Round " + round + " — " + phase +
      ". Its phase position and " + undoCount + " undo snapshot" + (undoCount === 1 ? "" : "s") +
      " are not part of this game journal. Add any missing setup details before finishing this record."
  };
  saveLocal();
}
function newId() {
  return window.crypto && crypto.randomUUID ? crypto.randomUUID() :
    "game-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
}
function gameName(game) {
  return (game.luminary || "Luminary not recorded") + " / " + (game.profession || "Profession not recorded");
}
function dateLabel(value) {
  if (!value) return "Date not recorded";
  const date = new Date(value + "T12:00:00");
  return Number.isNaN(date.getTime()) ? value :
    new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(date);
}
function outcomeLabel(value) {
  return ({ won: "Victory", lost: "Defeat", abandoned: "Abandoned" })[value] || "In progress";
}
function nav(active) {
  const items = [
    ["start", "Getting Started", "#/start", "01"],
    ["campaign", "Campaign", "#/campaign", "02"],
    ["rules", "Rules", "#/rules", "03"]
  ];
  navRoot.innerHTML = items.map(item =>
    '<a class="nav-item ' + (active === item[0] ? "active" : "") + '" href="' + item[2] +
    '" ' + (active === item[0] ? 'aria-current="page"' : '') + '><span class="nav-symbol">' +
    item[3] + '</span><span>' + item[1] + '</span></a>'
  ).join("");
}
function errorBanner() {
  return campaign.error ? '<p class="error-copy" role="alert">' + esc(campaign.error) + '</p>' : "";
}
function home() {
  nav("");
  appRoot.innerHTML =
    '<section class="brand-hero"><div class="hero-art"></div><div class="hero-copy"><div class="eyebrow">A GAME COMPANION</div>' +
    '<div class="brand-title">RADIANCE</div><p>Let a little light go a long way.</p></div></section>' +
    '<section class="home-intro"><div class="page-kicker">WELCOME, LUMINARY</div><h1>Where would you like to begin?</h1>' +
    '<p>Learn the game, keep a record of your journeys, and find a rule when you need it.</p></section>' +
    (campaign.active ? '<a class="resume-strip" href="#/campaign"><span><strong>Journey in progress</strong><small>' +
      esc(gameName(campaign.active)) + ' · ' + esc(campaign.active.shade || "Shade not recorded") +
      '</small></span><b>›</b></a>' : '') +
    '<section class="home-destinations" aria-label="Main sections">' +
    '<a class="destination-card destination-start" href="#/start"><span class="destination-index">01</span>' +
    '<span class="destination-icon">✦</span><strong>Getting Started</strong><span class="destination-copy">Set up your game, then learn your first round one step at a time.</span><span class="destination-link">Begin learning ›</span></a>' +
    '<a class="destination-card destination-campaign" href="#/campaign"><span class="destination-index">02</span>' +
    '<span class="destination-icon">◷</span><strong>Campaign</strong><span class="destination-copy">Record every attempt and look back on the journeys you have made.</span>' +
    '<span class="destination-link">' + campaign.games.length + ' recorded · View journal ›</span></a>' +
    '<a class="destination-card destination-rules" href="#/rules"><span class="destination-index">03</span>' +
    '<span class="destination-icon">⌕</span><strong>Rules</strong><span class="destination-copy">Search game terms, phases and mechanics with page references.</span><span class="destination-link">Find a rule ›</span></a>' +
    '</section><footer class="home-footnote">The physical game remains the source of truth.<br>Designed for play beside your table.</footer>' + errorBanner();
}

function setupCard(step, index) {
  const done = setupDone.includes(step.id);
  return '<details class="guide-card setup-card" ' + (!done && setupDone.length === index ? "open" : "") + '><summary>' +
    '<span class="step-number ' + (done ? "done" : "") + '">' + (done ? "✓" : String(index + 1).padStart(2, "0")) +
    '</span><span class="step-summary"><strong>' + esc(step.title) + '</strong><small>' + esc(step.summary) +
    '</small></span><span class="disclosure">⌄</span></summary><div class="guide-card-body">' +
    (step.advice && step.note ? '<aside class="note advice"><strong>First-game suggestion</strong><p>' + esc(step.note) + '</p></aside>' : "") +
    '<ol class="step-list">' + step.steps.map(text => '<li>' + esc(text) + '</li>').join("") + '</ol>' +
    (step.note && !step.advice ? '<aside class="note"><strong>Remember</strong><p>' + esc(step.note) + '</p></aside>' : "") +
    ((step.related || []).length ? '<div class="related-block"><span class="section-label">RELATED RULES</span><div class="related-links">' +
      step.related.map(id => findRule(id)).filter(Boolean).map(rule => link("#/rule/" + rule.id, rule.title)).join("") +
      '</div></div>' : "") + source(step.pages) +
    '<div class="guide-card-foot"><button class="complete-button ' + (done ? "is-complete" : "") +
    '" type="button" data-action="toggle-setup" data-id="' + esc(step.id) + '">' +
    (done ? "Mark as not done" : "Mark step complete") + '</button></div></div></details>';
}
function phaseCard(phase, index) {
  const related = (phase.related || []).map(id => findRule(id)).filter(Boolean);
  return '<details class="guide-card phase-card"><summary><span class="phase-number">' + (index + 1) +
    '</span><span class="step-summary"><strong>' + esc(phase.title) + '</strong><small>' + esc(phase.summary) +
    '</small></span><span class="disclosure">⌄</span></summary><div class="guide-card-body"><p class="purpose">' +
    esc(phase.purpose) + '</p><ol class="step-list">' + phase.steps.map(text => '<li>' + esc(text) + '</li>').join("") +
    '</ol>' + (phase.note ? '<aside class="note"><strong>Remember</strong><p>' + esc(phase.note) + '</p></aside>' : "") +
    (related.length ? '<div class="related-block"><span class="section-label">RELATED RULES</span><div class="related-links">' +
      related.map(rule => link("#/rule/" + rule.id, rule.title)).join("") + '</div></div>' : "") +
    source(phase.pages) + '</div></details>';
}
function startPage(mode, focus) {
  nav("start");
  const isRound = mode === "round";
  const doneCount = content.setup.filter(step => setupDone.includes(step.id)).length;
  const setup = content.setup.map(setupCard).join("");
  const phases = content.phases.map(phaseCard).join("");
  appRoot.innerHTML = header("THE BEGINNING", "Getting Started", "A practical guide to setting up Radiance and learning how a round unfolds.") +
    '<div class="guide-switch"><a class="' + (!isRound ? "selected" : "") + '" href="#/start/setup">Set up your game</a>' +
    '<a class="' + (isRound ? "selected" : "") + '" href="#/start/round">Play your first round</a></div>' +
    (isRound ?
      '<section class="guide-overview round-overview"><span class="eyebrow">THE ROUND AT A GLANCE</span><h2>Eight phases. One journey.</h2>' +
      '<p>Resolve each phase in order. The cards below explain what to do and what to watch for. Travel happens during Explore when a Location is completed.</p>' +
      '<div class="phase-ribbon">' + content.phases.map((phase, i) => '<span>' + (i + 1) + '</span>').join("") + '</div></section>' +
      '<section class="guide-list">' + phases + '</section>' +
      '<aside class="travel-callout"><strong>Travel is part of Explore</strong><p>When you fully explore a Location, you immediately choose a destination and resolve travel. It is not a separate ninth phase.</p>' +
      source("55–60") + '</aside>' +
      '<section class="beyond-round-card"><span class="eyebrow">AFTER YOUR FIRST ROUND</span><h2>The journey continues.</h2>' +
      '<div class="beyond-round-step"><strong>1. Start the next round</strong><p>After Refresh, return to Staging and repeat the eight phases. Continue until you win or lose.</p><small>Rulebook · pp. 42–43</small></div>' +
      '<div class="beyond-round-step"><strong>2. Keep moving south-east</strong><p>Fully exploring a normal Location gives its XP reward and triggers immediate travel. Distance changes your Threat and Resistance tracks; the Shade Influence track also advances.</p><small>Rulebook · pp. 54–60</small></div>' +
      '<div class="beyond-round-step"><strong>3. Find and face the Shade</strong><p>Each Shade lists its Final Locations and any special reveal rules. By default, the Shade is revealed at the end of the next Staging phase after you travel to a Final Location. Standard victory requires defeating the Shade, fully exploring that Final Location, and surviving to the end of the round after both conditions are complete. The Shade card may add or change requirements; the two conditions need not happen in the same turn or in a particular order.</p><small>Rulebook · pp. 66–69</small></div>' +
      '<div class="beyond-round-step"><strong>Know when the game ends</strong><p>You lose if Wounds reach your Luminary HP, you reach your Shade’s Corruption or completed-Treachery limit, or cannot afford the three cheapest cards in your hand during Action Set.</p><small>Rulebook · p. 42</small></div>' +
      '<p class="final-location-note">The Final Location is different: when it is explored, exhaust it instead of travelling and do not take its XP reward. It may be explored further; its effects remain in play and it can still gain Threat. Its EV also increases by 1 for each Obstacle. The rulebook describes the additional mat adjustment as the “progress track” on p.69, whereas the standard Explore rule calls it Resistance on p.54; verify that adjustment from the physical mat rather than assuming the wording.</p></section>' +
      '<aside class="example-caveat"><span class="eyebrow">ABOUT THE WORKED EXAMPLE</span><p>The supplied example round uses Justice / Wayfarer, arranged enemy and Location decks, and special setup choices for teaching. Use it to see how decisions connect; use the rulebook for your normal setup and actual rules.</p><small>Example round · pp. 1–5; Rulebook · pp. 14–21</small></aside>'
      :
      '<section class="guide-overview"><div class="overview-title"><span class="eyebrow">YOUR FIRST GAME</span><span class="progress-count">' +
      doneCount + ' / ' + content.setup.length + ' complete</span></div><div class="progress-track"><span style="width:' +
      Math.round(doneCount / content.setup.length * 100) + '%"></span></div><p>Work through the five steps in order. Put the physical components on the table as you go; the checklist is here to keep you on track.</p></section>' +
      '<div class="first-game-pick"><div class="pick-symbol">✦</div><div><span class="eyebrow">FIRST-GAME RECOMMENDATION</span><p>The rulebook’s suggested first-game pairings are <strong>Courage / Wayfarer</strong>, <strong>Justice / Wayfarer</strong>, or <strong>Temperance / Scorchwright</strong>. Choose <strong>Ember</strong> or <strong>Spark</strong> for your first play.</p><small>Rulebook · pp. 14, 21, 70–71</small></div></div>' +
      '<p class="guide-scope-note">This walkthrough follows the solo rules. Radiance’s two-player co-op uses the separate Twin Flames variant; see the Rules reference (pp. 91–97).</p>' +
      '<section class="guide-list">' + setup + '</section>' +
      '<div class="next-step-panel"><span class="eyebrow">READY TO PLAY?</span><h2>Learn the rhythm of a round.</h2><p>Once your components are set up, follow the eight phases below. Keep the physical cards and mats in control of the game state.</p><a class="primary-button" href="#/start/round">Start the first round <span>›</span></a></div>'
    ) + errorBanner();
  if (isRound && focus) requestAnimationFrame(() => {
    const target = document.getElementById("phase-" + focus);
    if (target) { target.open = true; target.scrollIntoView({ block: "start", behavior: "smooth" }); }
  });
}

const popular = ["quest-area", "travel", "wounds", "treachery", "growth", "shade", "difficulty-settings", "skills"];
function ruleRow(rule, isPhase) {
  return '<a class="rule-result" href="#/rule/' + esc(rule.id) + '"><span class="rule-result-copy"><strong>' +
    esc(rule.title) + '</strong><small>' + esc(rule.summary) + '</small></span><span class="rule-result-end">' +
    source(rule.pages) + '<b>›</b></span></a>';
}
function ruleSearch(q) {
  const all = entries().filter(item => ruleCategory === "all" || (ruleCategory === "phases" ? item.type === "phase" : item.type !== "phase"));
  const query = q.trim().toLocaleLowerCase("en-GB");
  const results = query ? searchRules(all.map(item => ({
    ...item,
    keywords: [item.title, item.summary, item.pages, ...(item.steps || []), ...(item.body || []), ...(item.related || [])]
  })), query) : all.filter(item => popular.includes(item.id));
  const target = document.getElementById("rule-results");
  const count = document.getElementById("rule-count");
  if (!target || !count) return;
  count.textContent = query ? results.length + (results.length === 1 ? " result" : " results") : "POPULAR REFERENCES";
  target.innerHTML = results.length ? results.map(item => ruleRow(item, item.type === "phase")).join("") :
    '<div class="empty-search"><strong>No matching rules</strong><p>Try a broader word, a phase name or one of the game terms.</p></div>';
}
function rulesPage(q) {
  nav("rules");
  appRoot.innerHTML = header("QUICK REFERENCE", "Rules", "Search the wording you remember or browse by subject.") +
    '<div class="rules-search-panel"><label class="search-field"><span class="search-icon">⌕</span><input id="rule-search" type="search" autocomplete="off" placeholder="Search rules and game terms…" value="' +
    esc(q) + '" aria-label="Search rules and game terms"><button type="button" id="clear-search" aria-label="Clear search" ' +
    (q ? "" : "hidden") + '>×</button></label></div>' +
    '<div class="category-strip" aria-label="Filter rules">' +
    [["all","All"],["phases","Round phases"],["concepts","Core concepts"]].map(([value,label]) =>
      '<button class="category-chip ' + (ruleCategory === value ? "selected" : "") + '" type="button" data-category="' +
      value + '">' + label + '</button>').join("") + '</div>' +
    '<section class="rules-results-section"><div class="section-heading"><h2 id="rule-count">POPULAR REFERENCES</h2></div>' +
    '<div id="rule-results"></div></section>' +
    '<p class="rules-footnote">Summaries are paraphrased from the supplied rulebook. The printed rulebook and your cards remain authoritative.</p>' +
    errorBanner();
  ruleSearch(q);
}
function ruleDetail(id) {
  nav("rules");
  const item = findRule(id);
  if (!item) { rulesPage(""); return; }
  const isPhase = item.type === "phase";
  const related = (item.related || []).map(key => findRule(key)).filter(Boolean);
  const body = isPhase ? '<p class="purpose">' + esc(item.purpose) + '</p><ol class="step-list">' +
    item.steps.map(text => '<li>' + esc(text) + '</li>').join("") + '</ol>' +
    (item.note ? '<aside class="note"><strong>Remember</strong><p>' + esc(item.note) + '</p></aside>' : "") :
    item.body.map(text => '<p>' + esc(text) + '</p>').join("");
  appRoot.innerHTML = '<div class="detail-back">' + link("#/rules", "‹ All rules", "back-link") +
    '<span>' + (isPhase ? "ROUND PHASE" : "RULE REFERENCE") + '</span></div>' +
    header("RULEBOOK REFERENCE", item.title, item.summary) +
    '<article class="detail-card"><div class="detail-source">' + source(item.pages) + '</div>' +
    '<div class="topic-body">' + body + '</div>' +
    (item.keywords ? '<div class="rule-keywords"><span>SEARCH TERMS</span>' +
      item.keywords.map(word => '<span>' + esc(word) + '</span>').join("") + '</div>' : "") +
    '</article>' +
    (related.length ? '<section class="content-section"><div class="section-heading"><h2>Related references</h2></div>' +
      related.map(rule => row("#/rule/" + rule.id, rule.title, rule.summary, "pp. " + rule.pages)).join("") + '</section>' : "") +
    '<div class="bottom-context">' + link("#/rules", "Back to Rules", "context-link") + '</div>' + errorBanner();
}

function selectField(label, name, options, selected, required) {
  return '<label class="form-field"><span>' + esc(label) + '</span><select name="' + name + '" ' +
    (required ? "required" : "") + '><option value="">Choose…</option>' +
    options.map(value => '<option value="' + esc(value) + '" ' + (value === selected ? "selected" : "") + '>' +
      esc(value) + '</option>').join("") + '</select></label>';
}
function inputField(label, name, value, type, placeholder) {
  return '<label class="form-field"><span>' + esc(label) + '</span><input name="' + name + '" type="' + (type || "text") +
    '" value="' + esc(value || "") + '" ' + (placeholder ? 'placeholder="' + esc(placeholder) + '"' : "") + '></label>';
}
const luminaries = ["Courage", "Justice", "Temperance", "Wisdom"];
const professions = ["Hunter", "Mender", "Scorchwright", "Wayfarer"];
const shades = ["Greed", "Pride", "Envy", "Wrath"];
const difficulties = ["Ember", "Spark", "Flame", "Blaze", "Radiant", "High Radiance", "Custom"];

function campaignStats() {
  const games = campaign.games;
  const wins = games.filter(game => game.outcome === "won").length;
  const losses = games.filter(game => game.outcome === "lost").length;
  const decided = wins + losses;
  return { total: games.length + (campaign.active ? 1 : 0), wins, losses, winRate: decided ? Math.round(wins / decided * 100) : 0 };
}
function campaignIndex() {
  nav("campaign");
  const stats = campaignStats();
  const active = campaign.active ? '<section class="active-journey"><div class="active-journey-head"><span>JOURNEY IN PROGRESS</span>' +
    '<small>' + Number(campaign.active.rounds || 0) + ' rounds played</small></div><h2>' + esc(gameName(campaign.active)) +
    '</h2><p>' + esc(campaign.active.shade || "Shade not recorded") + ' · ' + esc(campaign.active.difficulty || "Difficulty not recorded") +
    '</p><small>Started ' + esc(dateLabel(campaign.active.startedAt)) + '</small>' +
    (campaign.active.companion ? '<p class="muted-copy">Companion · ' + esc(campaign.active.companion) + '</p>' : "") +
    '<div class="active-actions"><a class="primary-button" href="#/campaign/edit-active">Edit details</a>' +
    '<a class="outline-button" href="#/campaign/finish">Finish game</a>' +
    '<button type="button" class="text-button" data-action="increment-round">+1 round</button></div></section>' :
    '<section class="empty-campaign"><div class="empty-symbol">◷</div><h2>Your next journey starts here.</h2><p>Start a game to keep its setup together, then record the outcome when you finish. Your history stays on this device.</p>' +
    '<a class="primary-button" href="#/campaign/new">Start a game <span>›</span></a></section>';
  const filters = [["all","All"],["won","Victories"],["lost","Defeats"],["abandoned","Abandoned"]].map(([value,label]) =>
    '<button class="filter-chip ' + (campaign.filter === value ? "selected" : "") + '" type="button" data-filter="' +
    value + '">' + label + '</button>').join("");
  const records = campaign.games.filter(game => !campaign.filter || campaign.filter === "all" || game.outcome === campaign.filter);
  appRoot.innerHTML = header("YOUR JOURNEYS", "Campaign", "A personal record of every attempt to bring the light back to Farhome.") +
    active +
    '<section class="campaign-stats"><div><strong>' + stats.total + '</strong><span>Games</span></div><div><strong>' + stats.wins +
    '</strong><span>Victories</span></div><div><strong>' + stats.losses + '</strong><span>Defeats</span></div><div><strong>' +
    stats.winRate + '%</strong><span>Win rate</span></div></section>' +
    '<div class="campaign-actions">' + (!campaign.active ? '<a class="primary-button" href="#/campaign/new">Start a game <span>›</span></a>' : "") +
    '<a class="outline-button" href="#/campaign/past">Add a past game</a></div>' +
    '<section class="history-section"><div class="section-heading"><div><span class="eyebrow">THE JOURNAL</span><h2>Game history</h2></div>' +
    '<span>' + campaign.games.length + ' recorded</span></div><div class="filter-row">' + filters + '</div>' +
    (records.length ? '<div class="history-list">' + records.map(game => gameRow(game)).join("") + '</div>' :
      '<div class="empty-history">' + (campaign.games.length ? "No games match this filter." : "Your completed games will appear here.") + '</div>') +
    '</section><p class="privacy-note">This is your personal game journal, not an additional Radiance game mode. Records stay in this browser on this device; they are not uploaded or synchronised to an account.</p>' +
    errorBanner();
}
function gameRow(game) {
  return '<a class="history-row" href="#/campaign/record/' + encodeURIComponent(game.id) + '">' +
    '<span class="outcome-mark outcome-' + esc(game.outcome) + '">' + (game.outcome === "won" ? "✦" : game.outcome === "lost" ? "×" : "–") + '</span>' +
    '<span class="history-copy"><strong>' + esc(gameName(game)) + '</strong><small>' + esc(game.shade || "Shade not recorded") +
    ' · ' + esc(game.difficulty || "Difficulty not recorded") + '</small><small>' + esc(dateLabel(game.finishedAt || game.startedAt)) +
    (game.rounds ? ' · ' + esc(game.rounds) + ' rounds' : '') + '</small></span><span class="history-result">' +
    esc(outcomeLabel(game.outcome)) + ' <b>›</b></span></a>';
}
function campaignForm(mode, game) {
  nav("campaign");
  const editing = mode === "edit-active" || mode === "edit-past";
  const isFinish = mode === "finish";
  const isPast = mode === "past" || mode === "edit-past";
  const heading = mode === "new" ? "Start a game" : mode === "past" ? "Record a past game" :
    isFinish ? "Finish this game" : editing ? "Edit game details" : "Campaign";
  if (mode === "new" && campaign.active) {
    appRoot.innerHTML = header("CAMPAIGN", "A game is already in progress", "Finish or abandon it before starting another.") +
      '<div class="detail-card"><p>Your active game is saved above your history.</p><a class="primary-button" href="#/campaign">Return to Campaign</a></div>';
    return;
  }
  if (isFinish && !campaign.active) {
    appRoot.innerHTML = header("CAMPAIGN", "No active game", "There is no current journey to finish.") +
      '<a class="primary-button" href="#/campaign">Return to Campaign</a>';
    return;
  }
  const dateName = isFinish || mode === "edit-past" ? "finishedAt" : "startedAt";
  const dateValue = game ? (game[dateName] || game.startedAt || today()) : today();
  const current = game || {};
  appRoot.innerHTML = header("CAMPAIGN JOURNAL", heading,
    isFinish ? "Record how this journey ended. Your notes can preserve the decisions and moments that stood out." :
    isPast ? "Add a previous play so your campaign history starts where you need it." :
    "Record the setup you are playing. Your campaign entry will be saved on this device.") +
    '<form class="record-form" data-form="' + mode + '" ' + (game && game.id ? 'data-id="' + esc(game.id) + '"' : "") + '>' +
    '<section class="form-section"><span class="eyebrow">THE GAME</span>' +
    (isFinish ? "" :
      '<div class="form-grid">' +
      selectField("Luminary", "luminary", luminaries, current.luminary, true) +
      selectField("Profession", "profession", professions, current.profession, true) +
      selectField("Shade", "shade", shades, current.shade, true) +
      selectField("Difficulty", "difficulty", difficulties, current.difficulty || "Ember", true) +
      inputField("Companion (optional)", "companion", current.companion, "text", "Name or strength") +
      inputField("Custom rating (if used)", "customRating", current.customRating, "number", "") +
      '</div>') +
    '<div class="form-grid">' + (mode === "edit-past" ? inputField("Date played", "startedAt", current.startedAt, "date") : "") +
    inputField(isFinish || mode === "edit-past" ? "Date finished" : "Date played", dateName, dateValue, "date") +
    '<label class="form-field"><span>Rounds played</span><input type="number" name="rounds" min="0" max="999" value="' +
    esc(current.rounds || 0) + '"></label>' + '</div>' +
    (isFinish || isPast ? '<label class="form-field"><span>Outcome</span><select name="outcome" required>' +
      '<option value="">Choose outcome…</option>' +
      '<option value="won" ' + (current.outcome === "won" ? "selected" : "") + '>Victory</option>' +
      '<option value="lost" ' + (current.outcome === "lost" ? "selected" : "") + '>Defeat</option>' +
      '<option value="abandoned" ' + (current.outcome === "abandoned" ? "selected" : "") + '>Abandoned</option></select></label>' : "") +
    '</section><section class="form-section"><span class="eyebrow">YOUR NOTES</span>' +
    '<label class="form-field"><span>Notes (optional)</span><textarea name="notes" rows="4" placeholder="Build, key moments, what you learned…">' +
    esc(current.notes || "") + '</textarea></label></section>' +
    '<div class="form-actions"><a class="outline-button" href="#/campaign">Cancel</a>' +
    '<button class="primary-button" type="submit">' + (isFinish ? "Save result" : mode === "new" ? "Start journey" : isPast ? "Add to campaign" : "Save changes") + '</button></div>' +
    '</form>' + errorBanner();
}
function campaignRecord(id) {
  nav("campaign");
  const game = campaign.games.find(item => item.id === id);
  if (!game) { campaignIndex(); return; }
  appRoot.innerHTML = header("CAMPAIGN JOURNAL", outcomeLabel(game.outcome), dateLabel(game.finishedAt || game.startedAt)) +
    '<article class="record-detail"><div class="record-status outcome-' + esc(game.outcome) + '">' + esc(outcomeLabel(game.outcome)) + '</div>' +
    '<h2>' + esc(gameName(game)) + '</h2><div class="record-grid"><div><small>Shade</small><strong>' + esc(game.shade || "Not recorded") +
    '</strong></div><div><small>Difficulty</small><strong>' + esc(game.difficulty || "Not recorded") +
    (game.customRating != null ? ' · ' + esc(game.customRating) : '') + '</strong></div><div><small>Started</small><strong>' +
    esc(dateLabel(game.startedAt)) + '</strong></div><div><small>Rounds</small><strong>' + esc(game.rounds || 0) + '</strong></div></div>' +
    (game.companion ? '<div class="record-note"><small>Companion</small><p>' + esc(game.companion) + '</p></div>' : "") +
    '<div class="record-note"><small>Notes</small><p>' + esc(game.notes || "No notes recorded for this game.") + '</p></div>' +
    '<div class="form-actions"><a class="outline-button" href="#/campaign">Back to Campaign</a>' +
    '<a class="primary-button" href="#/campaign/edit/' + encodeURIComponent(game.id) + '">Edit record</a></div>' +
    '<button class="delete-link" type="button" data-action="delete-record" data-id="' + esc(game.id) + '">Delete this record</button></article>' +
    errorBanner();
}

function render() {
  if (!content) return;
  const route = location.hash || "#/";
  const parts = route.split("?")[0].replace(/^#\/?/, "").split("/").filter(Boolean);
  const query = new URLSearchParams(route.split("?")[1] || "").get("q") || "";
  if (!parts.length) return home();
  if (parts[0] === "start") return startPage(parts[1] === "round" ? "round" : "setup", parts[2] || new URLSearchParams(route.split("?")[1] || "").get("phase"));
  if (parts[0] === "rules") { ruleCategory = "all"; return rulesPage(query); }
  if (parts[0] === "rule" && parts[1]) return ruleDetail(decodeURIComponent(parts[1]));
  if (parts[0] === "campaign") {
    const page = parts[1] || "";
    if (!page) return campaignIndex();
    if (page === "new" || page === "past" || page === "finish") return campaignForm(page, campaign.active);
    if (page === "edit-active") return campaignForm("edit-active", campaign.active);
    if (page === "edit" && parts[2]) {
      const game = campaign.games.find(item => item.id === decodeURIComponent(parts[2]));
      return game ? campaignForm("edit-past", game) : campaignIndex();
    }
    if (page === "record" && parts[2]) return campaignRecord(decodeURIComponent(parts[2]));
  }
  home();
}

async function handleSubmit(event) {
  const form = event.target.closest("form[data-form]");
  if (!form) return;
  event.preventDefault();
  const data = new FormData(form);
  const mode = form.dataset.form;
  const id = form.dataset.id;
  const existingGame = mode === "edit-past" ? campaign.games.find(game => game.id === id) : null;
  const previous = (mode === "finish" || mode === "edit-active") ? (campaign.active || {}) : (existingGame || {});
  const ratingInput = data.get("customRating");
  const fields = {
    startedAt: data.get("startedAt") || previous.startedAt || today(),
    finishedAt: (mode === "new" || mode === "edit-active") ? null : (data.get("finishedAt") || data.get("startedAt") || previous.finishedAt || today()),
    luminary: data.get("luminary") || previous.luminary || "",
    profession: data.get("profession") || previous.profession || "",
    shade: data.get("shade") || previous.shade || "",
    difficulty: data.get("difficulty") || previous.difficulty || "Ember",
    customRating: ratingInput === null || ratingInput === "" ? (previous.customRating == null ? null : previous.customRating) : Number(ratingInput),
    companion: data.get("companion") || previous.companion || "",
    outcome: data.get("outcome") || previous.outcome || "",
    rounds: Math.max(0, Number(data.get("rounds")) || 0),
    notes: data.get("notes") == null ? (previous.notes || "") : data.get("notes")
  };
  campaign.error = "";
  if (mode === "new") {
    campaign.active = { ...fields, id: "active", status: "in-progress", outcome: "" };
  } else if (mode === "past") {
    campaign.games.unshift({ ...fields, id: newId(), status: "completed" });
  } else if (mode === "finish" && campaign.active) {
    campaign.games.unshift({ ...campaign.active, ...fields, id: newId(), status: "completed" });
    campaign.active = null;
  } else if (mode === "edit-active" && campaign.active) {
    campaign.active = { ...campaign.active, ...fields, id: "active", status: "in-progress", outcome: "" };
  } else if (mode === "edit-past" && id) {
    campaign.games = campaign.games.map(game => game.id === id ? { ...game, ...fields, id } : game);
  }
  if (!saveLocal()) campaign.error = "Your browser could not save this record. Check available storage space.";
  render();
  if (!campaign.error) location.hash = "#/campaign";
}
function handleClick(event) {
  const actionButton = event.target.closest("[data-action]");
  const categoryButton = event.target.closest("[data-category]");
  const filterButton = event.target.closest("[data-filter]");
  if (categoryButton) {
    ruleCategory = categoryButton.dataset.category;
    const q = document.getElementById("rule-search") ? document.getElementById("rule-search").value : "";
    rulesPage(q);
    return;
  }
  if (filterButton) {
    campaign.filter = filterButton.dataset.filter;
    campaignIndex();
    return;
  }
  if (actionButton) {
    const action = actionButton.dataset.action;
    if (action === "toggle-setup") {
      const id = actionButton.dataset.id;
      setupDone = setupDone.includes(id) ? setupDone.filter(item => item !== id) : [...setupDone, id];
      saveLocal();
      startPage("setup");
    }
    if (action === "increment-round" && campaign.active) {
      campaign.active.rounds = (Number(campaign.active.rounds) || 0) + 1;
      if (!saveLocal()) campaign.error = "Your browser could not save this change.";
      campaignIndex();
    }
    if (action === "delete-record") {
      if (confirm("Delete this game record? This cannot be undone.")) {
        campaign.games = campaign.games.filter(game => game.id !== actionButton.dataset.id);
        saveLocal();
        location.hash = "#/campaign";
      }
    }
  }
  if (event.target.id === "clear-search") {
    const input = document.getElementById("rule-search");
    if (input) { input.value = ""; input.focus(); ruleSearch(""); document.getElementById("clear-search").hidden = true; }
  }
}
function handleInput(event) {
  if (event.target.id === "rule-search") {
    const clear = document.getElementById("clear-search");
    if (clear) clear.hidden = !event.target.value;
    ruleSearch(event.target.value);
  }
}
async function start() {
  try {
    const response = await fetch("data/content.json");
    if (!response.ok) throw new Error("Rule content unavailable");
    content = await response.json();
    loadLocal();
    await migrateLegacyActive();
    campaign.filter = "all";
    render();
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("service-worker.js").catch(() => {});
    }
  } catch (error) {
    appRoot.innerHTML = "<h1>Radiance</h1><p>The companion could not load its reference content. Refresh while online.</p>";
  }
}
document.addEventListener("click", handleClick);
document.addEventListener("submit", handleSubmit);
document.addEventListener("input", handleInput);
window.addEventListener("hashchange", render);
start();
