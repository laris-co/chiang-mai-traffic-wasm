// Serves docs/ on this machine only, under the same path as on GitHub Pages:
//   bun tools/serve.ts          http://127.0.0.1:4393/chiang-mai-traffic-wasm/     (PORT=... for another port)
// A plugin may bring a part for the server: plugins/<id>/server.ts gives { "name": (url) => Response }, answered under
// plugins/<id>/<name>. The live sky needs one, because its source does not answer to web pages.
import { existsSync, readdirSync } from "node:fs";
const root = new URL("../docs/", import.meta.url).pathname, plugins = new URL("../plugins/", import.meta.url).pathname, base = "/chiang-mai-traffic-wasm/", port = Number(process.env.PORT) || 4393;
const answers = new Map<string, (url: URL) => Response | Promise<Response>>();
for (const id of readdirSync(plugins)) if (existsSync(plugins + id + "/server.ts")) for (const [name, answer] of Object.entries((await import(plugins + id + "/server.ts")).default)) answers.set(`plugins/${id}/${name}`, answer as any);
Bun.serve({
  hostname: "127.0.0.1", port,
  async fetch(req) {
    const url = new URL(req.url), path = decodeURIComponent(url.pathname);
    if (!path.startsWith(base)) return Response.redirect(base, 302);
    const name = path.slice(base.length) || "index.html", answer = answers.get(name);
    if (answer) return answer(url);
    if (name.includes("..")) return new Response("bad path", { status: 400 });
    const f = Bun.file(root + name);
    return (await f.exists()) ? new Response(f, { headers: { "cache-control": "no-store" } }) : new Response("not found", { status: 404 });
  },
});
console.log(`http://127.0.0.1:${port}${base}`);
