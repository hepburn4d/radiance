import { PHASES, createInitialGameState, applyGameChange, undoGameChange, loadActiveGame, saveActiveGame, deleteActiveGame } from "./game-state.js";
const appRoot = document.getElementById("app");
const nav = document.getElementById("bottom-nav");
const BUILD_NUMBER = "009";
let gameState = null;
let storageError = "";
let content = null;
let lastRoute = "#/rules";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const route = () => location.hash || "#/";
const allEntries = () => [...content.setup, ...content.phases, ...content.topics];
const findEntry = id => allEntries().find(x => x.id === id);
const link = (hash, label, cls="text-link") => '<a class="'+cls+'" href="'+esc(hash)+'">'+esc(label)+'</a>';
const pageRef = pages => '<span class="source-ref">Rulebook · pp. '+esc(pages)+'</span>';

function setNav(active) {
  nav.innerHTML = [
    ["home","Home","#/"],
    ["guide","Guide","#/guide"],
    ["rules","Rules","#/rules"]
  ].map(([id,label,url]) => '<a href="'+url+'" class="nav-item '+(active===id?"active":"")+'" '+(active===id?'aria-current="page"':'')+'><span>'+label+'</span></a>').join("");
}
function header(title, back="#/", label="Home", kicker="") {
  return '<header class="page-header">'+(kicker?'<div class="page-kicker">'+esc(kicker)+'</div>':'')+'<h1>'+esc(title)+'</h1></header>';
}
function row(href,title,desc,meta="") {
  const numberClass = /^\d+$/.test(String(meta)) ? " row-number" : "";
  return '<a class="list-row" href="'+esc(href)+'"><span class="row-copy"><strong>'+esc(title)+'</strong><small>'+esc(desc||"")+'</small></span><span class="row-end">'+(meta?'<small class="'+numberClass.trim()+'">'+esc(meta)+'</small>':'')+'</span></a>';
}
function home() {
  setNav("home");
  const tracker = gameState
    ? '<section class="home-tracker"><div class="section-label">SAVED GAME</div><p class="muted-copy">Round '+gameState.round+' · '+esc(PHASES[gameState.phaseIndex])+'</p>'+link("#/game","Resume your game","context-link")+'</section>'
    : '<section class="home-tracker"><div class="section-label">GAME TRACKER</div><p class="muted-copy">Track your current round and phase as you play.</p>'+link("#/game","Open game tracker","context-link")+'</section>';
  appRoot.innerHTML = '<section class="home-screen"><div class="brand-hero"><div class="hero-art" role="img" aria-label="Radiance-inspired gold light over a deep violet field"></div><div class="hero-copy"><div class="eyebrow">SOLO GAME COMPANION</div><div class="brand-title">RADIANCE</div><p>Rules, guidance and game tracking</p></div></div><section class="home-primary"><a class="primary-action" href="#/guide"><span><strong>Your First Game</strong><small>Setup and your first round, step by step</small></span><b aria-hidden="true">›</b></a></section>'+tracker+'<section class="home-quick"><div class="section-label">QUICK REFERENCE</div>'+row("#/setup","Game setup","Five setup steps") + row("#/phases","Eight round phases","Jump straight to any phase") + row("#/search","Search rules","Find a rule or game term")+'</section></section>'+(storageError?'<p class="error-copy">'+esc(storageError)+'</p>':'');
}
function gameDashboard() {
  setNav("home");
  if (!gameState) {
    appRoot.innerHTML = header("Game tracker","#/","Home","ACTIVE SESSION")+
      '<div class="detail-card"><p class="purpose">No game in progress.</p><p class="muted-copy">Start a session to track the round and phase. Your rules reference remains available from the navigation.</p><button class="primary-action action-button" data-action="new-game">Start a new game</button></div>'+
      (storageError?'<p class="error-copy">'+esc(storageError)+'</p>':'')+
      '<div class="bottom-context">'+link("#/","Back to Home","context-link")+'</div>';
    return;
  }
  const phase=PHASES[gameState.phaseIndex] || PHASES[0];
  const lastChange=gameState.history[gameState.history.length-1];
  appRoot.innerHTML = header("Active Game","#/","Home","ROUND "+gameState.round)+
    '<section class="detail-card game-status"><div class="section-label">CURRENT PHASE</div><h2>'+esc(phase)+'</h2><p class="muted-copy">Your phase is saved independently of the screen you are viewing.</p><div class="phase-actions"><button class="action-button" data-action="previous-phase" '+(gameState.phaseIndex===0&&gameState.round===1?'disabled':'')+'>Previous</button><button class="action-button primary-action" data-action="next-phase">Complete phase</button></div></section>'+
    '<section class="content-section"><div class="section-heading"><h2>Session</h2><span>'+gameState.history.length+' / 50 undoable changes</span></div><button class="action-button" data-action="undo" '+(!gameState.history.length?'disabled':'')+'>Undo: '+esc(lastChange?.label || "No changes")+'</button><button class="action-button secondary-action" data-action="new-game">Start a different game…</button></section>'+
    (storageError?'<p class="error-copy">'+esc(storageError)+'</p>':'')+
    '<div class="bottom-context">'+link("#/","Back to Home","context-link")+'</div>';
}
function placeholderScreen(title, description, active) {
  setNav(active);
  const session=gameState?'<p class="muted-copy">Saved session · Round '+gameState.round+' · '+esc(PHASES[gameState.phaseIndex])+'</p>':'<p class="muted-copy">No active game. Start one from Game.</p>';
  appRoot.innerHTML=header(title,"#/","Game","GAME TRACKER")+
    '<article class="detail-card"><p class="purpose">'+esc(description)+'</p>'+session+'<p class="muted-copy">This area is a Stage 1 foundation. Its game-specific controls will be added in later stages.</p>'+link("#/","Return to Game","context-link")+'</article>';
}
async function handleGameAction(action) {
  if(action==="new-game") {
    if(gameState && !confirm("Replace the current active game? This cannot be undone.")) return;
    try {
      const fresh=createInitialGameState();
      await saveActiveGame(fresh);
      gameState=fresh; storageError=""; render();
    } catch(e) { storageError=e.message; render(); }
    return;
  }
  if(!gameState) return;
  let next=gameState;
  if(action==="undo") next=undoGameChange(gameState);
  if(action==="next-phase") {
    next=applyGameChange(gameState,{label:"Complete "+PHASES[gameState.phaseIndex],apply(state){
      if(state.phaseIndex===PHASES.length-1){state.phaseIndex=0;state.round+=1;}
      else state.phaseIndex+=1;
    }});
  }
  if(action==="previous-phase") {
    next=applyGameChange(gameState,{label:"Return to previous phase",apply(state){
      if(state.phaseIndex===0 && state.round>1){state.round-=1;state.phaseIndex=PHASES.length-1;}
      else state.phaseIndex=Math.max(0,state.phaseIndex-1);
    }});
  }
  if(next!==gameState) {
    try { await saveActiveGame(next); gameState=next; storageError=""; render(); }
    catch(e) { storageError=e.message; render(); }
  }
}
function setupIndex() {
  setNav("guide");
  appRoot.innerHTML = header("Game setup","#/","Home","SETUP")+
    '<section class="content-section"><div class="section-heading"><h2>Setup</h2><span>5 steps</span></div>'+content.setup.map((x,i)=>row("#/setup/"+x.id,x.title,x.summary,"0"+(i+1))).join("")+'</section><div class="bottom-context">'+link("#/guide","Your First Game","context-link")+'</div>';
}
function phasesIndex() {
  setNav("guide");
  appRoot.innerHTML = header("Eight round phases","#/","Home","ROUND REFERENCE")+
    '<section class="content-section"><div class="section-heading"><h2>Round sequence</h2></div>'+content.phases.map((x,i)=>row("#/phase/"+x.id,x.title,x.summary,String(i+1))).join("")+'</section><div class="bottom-context">'+link("#/guide","Your First Game","context-link")+'</div>';
}
function guide() {
  setNav("guide");
  appRoot.innerHTML = header("Your First Game","#/","Home","")+
    '<section class="content-section"><div class="section-heading"><h2>Setup</h2><span>5 steps</span></div>'+content.setup.map((x,i)=>row("#/setup/"+x.id,x.title,x.summary,"0"+(i+1))).join("")+'</section>'+
    '<section class="content-section"><div class="section-heading"><h2>Your first round</h2><span>8 phases</span></div>'+content.phases.map((x,i)=>row("#/phase/"+x.id,x.title,x.summary,String(i+1))).join("")+'</section>'+
    '<section class="content-section">'+row("#/topic/shade","Later rounds and the Shade","What changes after your first round")+'</section>';
}
function detail(entry, kind) {
  const isSetup = kind==="setup";
  const list = isSetup ? content.setup : content.phases;
  const index = list.findIndex(x=>x.id===entry.id);
  const previous = index>0 ? list[index-1] : (isSetup ? null : content.setup[content.setup.length-1]);
  const next = index<list.length-1 ? list[index+1] : (isSetup ? content.phases[0] : null);
  setNav("guide");
  let html = header(entry.title,"#/guide","All steps",isSetup?("SETUP · "+(index+1)+" OF 5"):("FIRST ROUND · PHASE "+(index+1)+" OF 8"));
  html += '<article class="detail-card"><p class="purpose">'+esc(entry.purpose)+'</p><ol class="step-list">'+entry.steps.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ol>';
  if(entry.note) html += '<aside class="note '+(entry.advice?"advice":"")+'"><strong>'+(entry.advice?"First-game suggestion":"Remember")+'</strong><p>'+esc(entry.note)+'</p></aside>';
  html += '<div class="related-block"><span class="section-label">RELATED RULES</span><div class="related-links">'+(entry.related||[]).map(id=>{const t=findEntry(id);return t?link("#/topic/"+id,t.title):""}).join("")+'</div></div>'+pageRef(entry.pages)+'</article>';
  html += '<div class="sequence-nav">'+(previous?link("#/"+(previous.type==="setup"?"setup/":"phase/")+previous.id,previous.title,"sequence-link"):'<span></span>')+(next?link("#/"+(next.type==="setup"?"setup/":"phase/")+next.id,next.title,"sequence-link next"):'<span></span>')+'</div>';
  appRoot.innerHTML=html+'<div class="bottom-context">'+link(isSetup?"#/setup":"#/phases",isSetup?"All setup steps":"All round phases","context-link")+"</div>";
}
function rules() {
  setNav("rules");
  appRoot.innerHTML=header("Rules","#/","Home","")+
    '<form class="search-box" id="search-form"><div class="search-control"><input id="rule-search" name="q" type="search" placeholder="Search rules and game terms" aria-label="Search rules and game terms" autocomplete="off"><button type="submit" aria-label="Search">⌕</button></div></form>'+
    '<section class="content-section"><div class="section-heading"><h2>Round phases</h2></div>'+content.phases.map((x,i)=>row("#/phase/"+x.id,x.title,x.summary,""+(i+1))).join("")+'</section>'+
    '<section class="content-section"><div class="section-heading"><h2>Key concepts</h2></div>'+content.topics.map(x=>row("#/topic/"+x.id,x.title,x.summary,"pp. "+x.pages)).join("")+'</section>';
  document.getElementById("search-form").addEventListener("submit",e=>{e.preventDefault();const q=document.getElementById("rule-search").value.trim();location.hash="#/search?q="+encodeURIComponent(q);});
}
function searchResults(q) {
  setNav("rules");
  const query=q.toLowerCase();
  const results=allEntries().map(x=>{
    const hay=[x.title,x.summary,x.purpose,...(x.steps||[]),...(x.body||[]),...(x.related||[])].join(" ").toLowerCase();
    const title=x.title.toLowerCase();
    const score=!query?0:(title===query?100:title.includes(query)?80:hay.includes(query)?40:0);
    return {x,score};
  }).filter(r=>!query||r.score>0).sort((a,b)=>b.score-a.score);
  let html=header("Search rules","#/rules","Rules","LOCAL SEARCH");
  html+='<form class="search-box" id="search-form"><div class="search-control"><input id="rule-search" name="q" type="search" value="'+esc(q)+'" placeholder="Search rules and game terms" aria-label="Search rules and game terms"><button type="submit" aria-label="Search">⌕</button></div></form>';
  html+='<section class="content-section"><div class="section-heading"><h2>'+(query?results.length+" results":"Search all references")+'</h2></div>';
  if(!query) html+='<p class="muted-copy">Try an official term, phase name or game mechanic.</p>';
  else if(!results.length) html+='<div class="empty-state"><strong>No matching rules</strong><p>Try another word or an official game term.</p></div>';
  else html+=results.map(({x})=>row("#/"+(x.type==="setup"?"setup/":x.type==="phase"?"phase/":"topic/")+x.id,x.title,x.summary,"pp. "+x.pages)).join("");
  html+='</section>';
  appRoot.innerHTML=html;
  document.getElementById("search-form").addEventListener("submit",e=>{e.preventDefault();location.hash="#/search?q="+encodeURIComponent(document.getElementById("rule-search").value.trim());});
}
function topic(entry) {
  setNav("rules");
  let html=header(entry.title,"#/rules","Rules","REFERENCE TOPIC");
  html+='<article class="detail-card"><p class="purpose">'+esc(entry.summary)+'</p><div class="topic-body">'+entry.body.map(p=>'<p>'+esc(p)+'</p>').join("")+'</div>'+pageRef(entry.pages)+'</article>';
  const related=content.phases.filter(x=>(x.related||[]).includes(entry.id));
  if(related.length) html+='<section class="content-section"><div class="section-heading"><h2>Used in these phases</h2></div>'+related.map(x=>row("#/phase/"+x.id,x.title,x.summary)).join("")+'</section>';
  appRoot.innerHTML=html+'<div class="bottom-context">'+link("#/rules","All rules","context-link")+"</div>";
}
function render() {
  const r=route();
  if(r==="#/"||r==="#"){home();return;}
  if(r==="#/game"){gameDashboard();return;}
  if(r==="#/guide"){guide();return;}
  if(r==="#/player"){placeholderScreen("Player","Player resources and character state.", "player");return;}
  if(r==="#/world"){placeholderScreen("World","Location, Progress, Threat and shared world state.", "world");return;}
  if(r==="#/enemies"){placeholderScreen("Enemies","Enemies in the Quest and Player areas.", "enemies");return;}
  if(r==="#/setup"){setupIndex();return;}
  if(r==="#/phases"){phasesIndex();return;}
  if(r==="#/rules"){rules();return;}
  if(r==="#/search"){searchResults("");return;}
  if(r.startsWith("#/search?")){const q=new URLSearchParams(r.split("?")[1]).get("q")||"";searchResults(q);return;}
  const parts=r.slice(2).split("/");
  if(parts[0]==="setup"||parts[0]==="phase"){
    const entry=findEntry(parts[1]);
    if(entry){detail(entry,parts[0]);return;}
  }
  if(parts[0]==="topic"){
    const entry=findEntry(parts[1]);
    if(entry){topic(entry);return;}
  }
  setNav("");
  appRoot.innerHTML=header("Page not found","#/","Home","REFERENCE")+'<div class="empty-state"><p>That reference could not be found.</p>'+link("#/rules","Browse rules")+'</div>';
}
appRoot.addEventListener("click", e => {
  const target=e.target instanceof Element ? e.target : e.target?.parentElement;
  const button=target?.closest("[data-action]");
  if(button && !button.disabled) handleGameAction(button.dataset.action);
});

async function start() {
  try {
    const response=await fetch("data/content.json");
    if(!response.ok) throw new Error("Content unavailable");
    content=await response.json();
    try { gameState=await loadActiveGame(); } catch(e) { storageError=e.message; }
    render();
    document.documentElement.style.setProperty("--build-number", '"Build ' + BUILD_NUMBER + '"');
    window.addEventListener("hashchange",render);
    if("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("service-worker.js").catch(()=>{});
    }
  } catch(e) {
    appRoot.innerHTML='<div class="empty-state"><h1>Radiance</h1><p>The reference library could not be loaded. Please refresh when you are online.</p></div>';
  }
}
start();