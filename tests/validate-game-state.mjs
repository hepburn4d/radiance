import fs from "node:fs";
import assert from "node:assert/strict";

const source = fs.readFileSync(new URL("../js/game-state.js", import.meta.url), "utf8");
const moduleUrl = "data:text/javascript;base64," + Buffer.from(source).toString("base64");
const game = await import(moduleUrl);

assert.equal(game.PHASES.length, 8);
assert.equal(game.PHASES[0], "Staging");
assert.equal(game.PHASES.at(-1), "Refresh");

let state = game.createInitialGameState("2026-01-01T00:00:00.000Z");
assert.equal(state.round, 1);
assert.equal(state.phaseIndex, 0);
assert.equal(state.history.length, 0);

for (let i = 0; i < 55; i++) {
  state = game.applyGameChange(state, {
    label: "Change " + (i + 1),
    apply(current) { current.round = i + 2; }
  }, "2026-01-01T00:00:01.000Z");
}
assert.equal(state.history.length, 50);
assert.equal(state.history.at(-1).label, "Change 55");

const undone = game.undoGameChange(state, "2026-01-01T00:00:02.000Z");
assert.equal(undone.round, 55);
assert.equal(undone.history.length, 49);

const initialUndo = game.undoGameChange(game.createInitialGameState());
assert.equal(initialUndo.round, 1);
assert.equal(initialUndo.history.length, 0);

console.log("Game state validation passed: eight phases, state changes, 50-entry history cap and undo.");
