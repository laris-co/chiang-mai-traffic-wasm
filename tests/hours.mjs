// How many vehicles at which hour, without a browser:  bun tests/hours.mjs   (part of `bun run check`)
import { readFileSync } from "node:fs";
import { dayOf, KINDS, makeHours } from "../plugins/traffic/hours.js";
let bad = 0; const check = (ok, text) => { if (!ok) bad++; console.log((ok ? "PASS  " : "FAIL  ") + text); };
const table = JSON.parse(readFileSync(new URL("../plugins/traffic/hours.json", import.meta.url), "utf8")), hours = makeHours(table), at = (iso) => dayOf(Date.parse(iso + "+07:00"));
check(KINDS.every(([k]) => table[k].length === 24 && table[k].every((c) => c > 3 && c < 140)), "five kinds of day with 24 hours each");
check(Math.abs(hours.share("friday", 17.5) - 1) < 1e-9 && hours.share("week", 3.5) < 0.08 && hours.share("week", 7.5) > 0.5 && hours.share("week", 7.5) < 0.62, "Friday at half past five is the measure; at half past three in the morning there are a sixteenth as many, in the morning rush a good half");
const u = (c) => c ** 0.767 * (1 + c / 100); check(Math.abs(u(82.4) / u(55.8) - 1.578) < 0.003, "the evening rush to the morning rush as TomTom has it: 1.578");
const sum = (k) => hours.bars(k).reduce((a, b) => a + b), peak = Math.max(...hours.bars("week")) / sum("week"); check(peak > 0.08 && peak < 0.11, `the busiest hour of a working day has ${(peak * 100).toFixed(1)} percent of the day`);
check(sum("sunday") < sum("week") * 0.9 && hours.share("saturday", 12.5) > hours.share("week", 12.5) * 1.3 && hours.share("saturday", 7.5) < hours.share("week", 7.5) * 0.45, "a Sunday has fewer; a Saturday fewer in the morning and more at noon");
check(hours.most > 1.6 && hours.most < 1.85 && sum("festival") > sum("week") * 1.4, `before a feast up to ${hours.most.toFixed(2)} times as many as on a Friday evening`);
check(KINDS.every(([k]) => Math.abs(hours.share(k, 0) - hours.share(k, 23.9999)) < 0.001) && hours.slower("friday", 17.5) > 1.9 && hours.slower("week", 3.5) < 1.06, "midnight joins midnight; in the rush a trip takes nearly twice as long");
const kinds = { "2026-12-27T12:00": "sunday", "2026-12-28T12:00": "week", "2026-12-30T12:00": "festival", "2027-01-03T23:00": "festival", "2027-01-04T01:00": "week", "2026-11-22T10:00": "festival", "2026-11-25T10:00": "festival", "2026-11-26T10:00": "week", "2027-04-13T15:00": "festival", "2026-12-10T09:00": "saturday", "2027-01-08T17:00": "friday", "2027-01-09T00:10": "saturday" };
const wrong = Object.entries(kinds).filter(([t, k]) => at(t).kind !== k).map(([t]) => t + " " + at(t).kind); check(!wrong.length, "New Year, Songkran, Loy Krathong, a public holiday and the ends of the days, by the clock of Chiang Mai" + (wrong.length ? ": " + wrong : ""));
check(Math.abs(at("2026-12-27T17:45").hour - 17.75) < 1e-9, "the hour is that of Chiang Mai, wherever the computer stands");
console.log(bad ? `${bad} FAILED` : "THE HOURS: ALL PASSED"); process.exit(bad ? 1 : 0);
