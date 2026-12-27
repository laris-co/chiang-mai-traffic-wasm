// Serves docs/ on this machine only, under the same path as on GitHub Pages:
//   bun tools/serve.ts          http://127.0.0.1:4393/chiang-mai-traffic-wasm/     (PORT=... for another port)
// A plugin may bring a part for the server: plugins/<id>/server.ts gives { "name": (url) => Response }, answered under
// plugins/<id>/<name>. The live sky needs one, because its source does not answer to web pages.
import { existsSync, readdirSync } from "node:fs";
const root = new URL("../docs/", import.meta.url).pathname, plugins = new URL("../plugins/", import.meta.url).pathname, base = "/chiang-mai-traffic-wasm/", port = Number(process.env.PORT) || 4393;
const answers = new Map<string, (url: URL) => Response | Promise<Response>>();
for (const id of readdirSync(plugins)) if (existsSync(plugins + id + "/server.ts")) for (const [name, answer] of Object.entries((await import(plugins + id + "/server.ts")).default)) answers.set(`plugins/${id}/${name}`, answer as any);
// Files with ?v= in their address never change (the build puts the stamp of its content there); the others are asked for again each
// time, and answered with "304, you have it" when nothing is new. Text goes out packed, packed once and kept
const packed = new Map<string, { tag: string, body: Uint8Array }>(), TEXT = /\.(js|css|json|html|txt|bin|wasm)$/;
async function answer(req: Request) {
  const url = new URL(req.url); let path = "";
  try { path = decodeURIComponent(url.pathname); } catch { /* not an address */ }
  if (!path || path.length > 500 || /[\0\\]|\.\./.test(path)) return new Response("bad address", { status: 400 });
  if (!path.startsWith(base)) return Response.redirect(base, 302);
  const name = path.slice(base.length) || "index.html", live = answers.get(name); if (live) return live(url);
  const f = Bun.file(root + name), s = await f.stat().catch(() => null); if (!s?.isFile()) return new Response("not found", { status: 404 });
  const tag = `"${s.size.toString(36)}-${Math.round(s.mtimeMs).toString(36)}"`, head: Record<string, string> = { etag: tag, "cache-control": url.searchParams.has("v") ? "public, max-age=31536000, immutable" : "no-cache", "content-type": f.type, vary: "accept-encoding" };
  if (req.headers.get("if-none-match") === tag) return new Response(null, { status: 304, headers: head });
  if (!TEXT.test(name) || !/\bgzip\b/.test(req.headers.get("accept-encoding") ?? "")) return new Response(f, { headers: head });
  let p = packed.get(name); if (p?.tag !== tag) packed.set(name, p = { tag, body: Bun.gzipSync(await f.bytes()) });
  return new Response(p.body, { headers: { ...head, "content-encoding": "gzip" } });
}
Bun.serve({ hostname: "127.0.0.1", port, development: false, fetch: answer, error: (e) => { console.error(e); return new Response("error", { status: 500 }); } });
console.log(`http://127.0.0.1:${port}${base}`);
