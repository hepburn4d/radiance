export const PHASES = ["Staging","Action Set","Engagement","Darkness","Explore","Travel","Attack","Defend","Refresh"];

export function createInitialGameState(now = new Date().toISOString()) {
  return {
    schemaVersion: 1,
    id: "active",
    status: "in-progress",
    createdAt: now,
    updatedAt: now,
    round: 1,
    phaseIndex: 0,
    player: {},
    world: {},
    enemies: [],
    history: []
  };
}

export function applyGameChange(state, change, now = new Date().toISOString()) {
  const next = structuredClone(state);
  const previous = structuredClone(state);
  delete previous.history;
  next.history = [...(state.history || []), {
    label: change.label,
    snapshot: previous,
    at: now
  }].slice(-50);
  change.apply(next);
  next.updatedAt = now;
  return next;
}

export function undoGameChange(state, now = new Date().toISOString()) {
  if (!state.history?.length) return state;
  const history = [...state.history];
  const last = history.pop();
  return {
    ...last.snapshot,
    history,
    updatedAt: now
  };
}

const DB_NAME = "radiance-companion";
const STORE = "sessions";

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in globalThis)) {
      reject(new Error("This browser does not support local game saving."));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open game storage."));
  });
}

export async function loadActiveGame() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE, "readonly").objectStore(STORE).get("active");
    request.onsuccess = () => { db.close(); resolve(request.result || null); };
    request.onerror = () => { db.close(); reject(request.error || new Error("Could not load the saved game.")); };
  });
}

export async function saveActiveGame(state) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(state);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error || new Error("Could not save the game.")); };
    tx.onabort = () => { db.close(); reject(tx.error || new Error("Game save was interrupted.")); };
  });
}

export async function deleteActiveGame() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete("active");
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error || new Error("Could not clear the saved game.")); };
  });
}
