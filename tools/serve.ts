// Serves docs/ on this machine only, under the same path as on GitHub Pages:
//   bun tools/serve.ts          http://127.0.0.1:4393/chiang-mai-traffic-wasm/     (PORT=... for another port)
//   it also gives sky.json, the live aircraft (tools/sky.ts)
import { sky } from "./sky.ts";
const root = new URL("../docs/", import.meta.url).pathname, base = "/chiang-mai-traffic-wasm/", port = Number(process.env.PORT) || 4393;
Bun.serve({
  hostname: "127.0.0.1", port,
  async fetch(req) {
    const path = decodeURIComponent(new URL(req.url).pathname);
    if (!path.startsWith(base)) return Response.redirect(base, 302);
    if (path === base + "sky.json") return sky(new URL(req.url).searchParams.has("fast"));
    const name = path.slice(base.length) || "index.html";
    if (name.includes("..")) return new Response("bad path", { status: 400 });
    const f = Bun.file(root + name);
    return (await f.exists()) ? new Response(f, { headers: { "cache-control": "no-store" } }) : new Response("not found", { status: 404 });
  },
});
console.log(`http://127.0.0.1:${port}${base}`);
