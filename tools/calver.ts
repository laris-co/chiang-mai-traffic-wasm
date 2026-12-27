// The version of the page, by the calendar: {yy}.{m}.{d}-alpha.{HMM}, the day and the minute in Bangkok (09:42 is 942).
//   bun tools/calver.ts             the version now, the newest tag, the next version. Writes nothing
//   bun tools/calver.ts --apply     writes the next one into package.json; the build puts it on the page
//   bun tools/calver.ts --stable    the same without "-alpha.…" (add --apply to write it)
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const file = new URL("../package.json", import.meta.url), text = readFileSync(file, "utf8"), now = JSON.parse(text).version as string, has = (a: string) => process.argv.includes("--" + a);
const part = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Bangkok", year: "2-digit", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((p) => [p.type, p.value]));
const next = `${part.year}.${+part.month}.${+part.day}` + (has("stable") ? "" : `-alpha.${+part.hour * 100 + +part.minute}`);
const rank = (v: string) => { const [, y, m, d, a] = v.match(/^v?(\d+)\.(\d+)\.(\d+)(?:-alpha\.(\d+))?$/) || []; return y === undefined ? -1 : ((+y * 100 + +m) * 100 + +d) * 10000 + (a === undefined ? 9999 : +a); };
let tag = ""; try { tag = execFileSync("git", ["tag", "--sort=-creatordate"], { cwd: new URL("../", import.meta.url), encoding: "utf8" }).split("\n")[0]; } catch { /* not a git checkout */ }
console.log(`now ${now} · newest tag ${tag || "none"} · next ${next}`);
if (has("apply")) {
  if (rank(next) <= rank(now)) { console.log("this minute has its version already"); process.exit(rank(next) === rank(now) ? 0 : 1); }
  writeFileSync(file, text.replace(`"version": "${now}"`, `"version": "${next}"`)); console.log("written into package.json");
}
