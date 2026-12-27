// The rules for a plugin's folder (PLUGINS.md), without a browser:  bun tests/plugins.mjs   (part of `bun run check`)
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { API } from "../web/host.js";
const root = new URL("../", import.meta.url).pathname, read = (p) => readFileSync(root + p, "utf8");
let bad = 0; const check = (ok, text) => { if (!ok) bad++; console.log((ok ? "PASS  " : "FAIL  ") + text); };
const list = JSON.parse(read("plugins/plugins.json")), folders = readdirSync(root + "plugins").filter((d) => statSync(root + "plugins/" + d).isDirectory());
check(new Set(list.map((p) => p.id)).size === list.length, `plugins.json lists ${list.length} plugins, each once`);
for (const { id } of list) {
  const at = `plugins/${id}/`, wrong = [];
  if (!/^[a-z][a-z0-9-]*$/.test(id)) wrong.push("its name");
  if (!folders.includes(id)) { check(false, `${id}: there is no folder`); continue; }
  const m = JSON.parse(read(at + "plugin.json"));
  if (m.api !== API) wrong.push("api is not " + API); if (!m.name || !m.about) wrong.push("name or about is missing");
  if (!Array.isArray(m.icon) || !m.icon.every(([tag, a]) => /^(path|circle|rect|line|polyline|polygon|ellipse)$/.test(tag) && typeof a === "object")) wrong.push("icon");
  if ((m.style !== false) !== existsSync(root + at + "style.css")) wrong.push("style.css and plugin.json do not agree");
  // only its own files, three and packages from npm: so that the folder can be taken to another page
  for (const f of readdirSync(root + at).filter((n) => /\.(js|ts)$/.test(n))) for (const [, , from] of read(at + f).matchAll(/(from\s+|import\s*\(\s*|import\s+)["']([^"'`]+)["']/g)) if (from.startsWith("..") || from.startsWith("/") || /^https?:/.test(from)) wrong.push(`${f} imports ${from}`);
  // as built: nothing but three is asked for from outside
  const out = `docs/plugins/${id}/`; if (!existsSync(root + out + "index.js")) wrong.push("not built: bun run build"); else for (const f of readdirSync(root + out).filter((n) => n.endsWith(".js"))) for (const [, from] of read(out + f).matchAll(/(?:from|import)\s*\(?\s*"([^"]+)"/g)) if (!/^(three($|\/)|\.\/)/.test(from) && /^[\w@./-]+$/.test(from) && from.length < 60 && !from.includes(" ")) if (/^(\.\.|\/|https?:|[a-z@][\w./-]*$)/.test(from) && !/^srgb/.test(from)) wrong.push(`built ${f} asks for ${from}`);
  if (existsSync(root + at + "server.ts")) { const part = await import(root + at + "server.ts").then((m) => m.default, (e) => ({ error: e })); if (part.error) wrong.push("server.ts: " + String(part.error.message || part.error).split("\n")[0]); else if (!Object.values(part).every((f) => typeof f === "function")) wrong.push("server.ts gives no answers"); }   // nothing else here reads that file: a slip in it would only show when the server starts
  if (existsSync(root + at + "engine.ts") && !WebAssembly.validate(readFileSync(root + out + "engine.wasm"))) wrong.push("engine.wasm");
  check(!wrong.length, `${id}: ${wrong.length ? wrong.join("; ") : `${m.name}, ${Math.round(statSync(root + out + "index.js").size / 1024)} kB, stands on its own`}`);
}
for (const f of folders) if (!list.some((p) => p.id === f) && existsSync(root + `plugins/${f}/plugin.json`)) check(false, `${f} is not in plugins.json`);
check(/^\{ "imports": \{ "three": /.test(read("web/index.html").match(/<script type="importmap">(.*?)<\/script>/)?.[1] || ""), "the page says where three.js is");
console.log(bad ? `${bad} FAILED` : "PLUGINS: ALL PASSED"); process.exit(bad ? 1 : 0);
