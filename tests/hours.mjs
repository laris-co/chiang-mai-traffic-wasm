// How many vehicles at which hour, without a browser:  bun tests/hours.mjs   (part of `bun run check`)
import { existsSync, readFileSync } from "node:fs";
import { dayOf, KINDS, makeHours } from "../plugins/traffic/hours.js";
let bad = 0; const check = (ok, text) => { if (!ok) bad++; console.log((ok ? "PASS  " : "FAIL  ") + text); };
const hours = makeHours(), at = (iso) => dayOf(Date.parse(iso + "+07:00")), here = (f) => new URL("../" + f, import.meta.url), sum = (k) => hours.bars(k).reduce((a, b) => a + b);
check(KINDS.every(([k]) => hours.bars(k).length === 24 && hours.bars(k).every((v) => v > 0.02 && v < 2)), "five kinds of day with 24 hours each, never empty");
{ let best = 0, when = 0; for (let h = 0; h < 24; h += 0.25) if (hours.share("friday", h) > best) { best = hours.share("friday", h); when = h; } check(Math.abs(best - 1) < 1e-9 && when > 16.5 && when < 18.5, `a Friday when people go home is the measure: ${Math.floor(when)}:${String((when % 1) * 60).padStart(2, "0")}`); }
check(hours.share("week", 3.5) < 0.1 && hours.share("week", 7.75) > hours.share("week", 10) && hours.share("week", 17.5) > hours.share("week", 7.75), "a working day: nearly nobody at half past three, a rush in the morning, a greater one in the evening");
{ const peak = Math.max(...hours.bars("week")) / sum("week"); check(peak > 0.07 && peak < 0.13, `the busiest hour of a working day has ${(peak * 100).toFixed(1)} percent of the day`); }
check(sum("sunday") < sum("week") && hours.share("saturday", 12.5) > hours.share("week", 12.5) && hours.share("saturday", 7.75) < hours.share("week", 7.75) * 0.6, "a Sunday has fewer; a Saturday fewer in the morning and more at noon");
check(hours.most > 1.1 && hours.most < 1.6 && sum("festival") > sum("week") * 1.3, `on a feast up to ${hours.most.toFixed(2)} times as many as on a Friday evening`);
check(KINDS.every(([k]) => Math.abs(hours.share(k, 0) - hours.share(k, 23.9999)) < 0.001) && hours.slower("friday", 17.25) > 1.85 && hours.slower("week", 3.5) < 1.1, "midnight joins midnight; in the rush a trip takes nearly twice as long");
const kinds = { "2026-12-27T12:00": "sunday", "2026-12-28T12:00": "week", "2026-12-30T12:00": "festival", "2027-01-03T23:00": "festival", "2027-01-04T01:00": "week", "2026-11-22T10:00": "festival", "2026-11-25T10:00": "festival", "2026-11-26T10:00": "week", "2027-04-13T15:00": "festival", "2026-12-10T09:00": "saturday", "2027-01-08T17:00": "friday", "2027-01-09T00:10": "saturday" };
const wrong = Object.entries(kinds).filter(([t, k]) => at(t).kind !== k).map(([t]) => t + " " + at(t).kind); check(!wrong.length, "New Year, Songkran, Loy Krathong, a public holiday and the ends of the days, by the clock of Chiang Mai" + (wrong.length ? ": " + wrong : ""));
check(Math.abs(at("2026-12-27T17:45").hour - 17.75) < 1e-9, "the hour is that of Chiang Mai, wherever the computer stands");
check(!existsSync(here("plugins/traffic/hours.json")) && !["plugins/traffic/hours.js", "plugins/traffic/index.js", "NOTICE.md", "README.md"].some((f) => /tomtom/i.test(readFileSync(here(f), "utf8"))), "the figures are our own: nothing of somebody else's table is left");
console.log(bad ? `${bad} FAILED` : "THE HOURS: ALL PASSED"); process.exit(bad ? 1 : 0);
