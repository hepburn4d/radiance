function cloneState(value) {
  return JSON.parse(JSON.stringify(value));
}

export const PHASES = ["Staging","Action Set","Engagement","Darkness","Explore","Attack","Defend","Refresh"];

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
  const next = cloneState(state);
  const previous = cloneState(state);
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
const FALLBACK_KEY = "radiance-companion-active-game";

function readFallback() {
  try {
    const raw = globalThis.localStorage?.getItem(FALLBACK_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeFallback(state) {
  try {
    if (!globalThis.localStorage) throw new Error("Browser storage is unavailable.");
    globalThis.localStorage.setItem(FALLBACK_KEY, JSON.stringify(state));
  } catch {
    throw new Error("This browser could not save your game. Check Safari website data settings and try again.");
  }
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) {
      reject(new Error("IndexedDB is unavailable."));
      return;
    }
    let request;
    try { request = globalThis.indexedDB.open(DB_NAME, 1); }
    catch (error) { reject(error); return; }
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open game storage."));
    request.onblocked = () => reject(new Error("Game storage is busy in another tab."));
  });
}

export async function loadActiveGame() {
  try {
    const db = await openDatabase();
    const result = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly");
      const request = tx.objectStore(STORE).get("active");
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("Could not load the saved game."));
      tx.oncomplete = () => db.close();
      tx.onerror = () => { db.close(); reject(tx.error || new Error("Could not read game storage.")); };
    });
    return result || readFallback();
  } catch {
    return readFallback();
  }
}

export async function saveActiveGame(state) {
  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(state);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error || new Error("Could not save the game.")); };
      tx.onabort = () => { db.close(); reject(tx.error || new Error("Game save was interrupted.")); };
    });
    try { globalThis.localStorage?.removeItem(FALLBACK_KEY); } catch {}
  } catch {
    writeFallback(state);
  }
}

export async function deleteActiveGame() {
  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).delete("active");
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error || new Error("Could not clear the saved game.")); };
      tx.onabort = () => { db.close(); reject(tx.error || new Error("Could not clear the saved game.")); };
    });
  } catch {}
  try { globalThis.localStorage?.removeItem(FALLBACK_KEY); } catch {}
}
