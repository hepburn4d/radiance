import assert from "node:assert/strict";
import fs from "node:fs";

const read = path => fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
const html = read("index.html");
const app = read("js/app.js");
const css = read("css/app.css");
const sw = read("service-worker.js");
const manifest = JSON.parse(read("manifest.webmanifest"));

assert.match(html, /<main id="app"/);
assert.match(html, /id="bottom-nav"/);
assert.match(html, /js\/app\.js/);
assert.match(app, /Getting Started/);
assert.match(app, /Campaign/);
assert.match(app, /Rules/);
assert.match(app, /migrateLegacyActive/);
assert.match(app, /Final Location/);
assert.match(css, /--parchment:#fff0cc/);
assert.match(css, /--violet:#4b3864/);
assert.match(css, /safe-area-inset-bottom/);
assert.match(sw, /data\/content\.json/);
assert.match(sw, /css\/app\.css/);
assert.match(sw, /js\/app\.js/);
assert.equal(manifest.display, "standalone");
assert.equal(manifest.start_url, "./");

console.log("App-shell validation passed.");
