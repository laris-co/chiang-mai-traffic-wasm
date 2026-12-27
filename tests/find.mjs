// The search for a flight, without a browser:  bun tests/find.mjs   (part of `bun run check`)
import { fits } from "../plugins/sky/find.js";
import { AIRLINES } from "../plugins/sky/airlines.js";
const P = (call, type, reg, id) => ({ call, type, reg, id }), planes = [P("THA102", "A320", "HS-TXH", "88084c"), P("AIQ3411", "A320", "HS-BBO", "880845"), P("TVJ114", "B38M", "HS-VZA", "885b42"), P("THA1021", "B77W", "HS-TKK", "880111"), P("", "GLF5", "", "88084d")];
const first = (q) => planes.map((a) => [a, fits(a, q)]).filter((r) => r[1]).sort((a, b) => b[1] - a[1]).map((r) => r[0].call || r[0].id);
let bad = 0; const check = (q, want) => { const got = first(q)[0]; const ok = got === want; if (!ok) bad++; console.log(`${ok ? "PASS" : "FAIL"}  "${q}" finds ${got}${ok ? "" : ", expected " + want}`); };
check("THA102", "THA102"); check("tha 102", "THA102"); check("TG102", "THA102"); check("tg-102", "THA102"); check("fd3411", "AIQ3411"); check("ไทยแอร์เอเชีย", "AIQ3411"); check("แอร์เอเชีย", "AIQ3411"); check("vietjet", "TVJ114"); check("การบินไทย", "THA102");
check("b77", "THA1021"); check("hs-vza", "TVJ114"); check("88084D", "88084d"); check("ะเๅจ/", "THA102");   // the last one: tg102 with the Thai layout on
const KMG = { iata: "KMG", icao: "ZPPP", th: "คุนหมิง", city: "Kunming" }, CNX = { iata: "CNX", icao: "VTCC", th: "เชียงใหม่", city: "Chiang Mai" }, HKT = { iata: "HKT", icao: "VTSP", th: "ภูเก็ต", city: "Phuket" };
planes.push({ ...P("CES9640", "B738", "B-1308", "780001"), way: { from: CNX, to: KMG } }, { ...P("CSC3930", "A20N", "B-8680", "780002"), way: { from: HKT, to: CNX } });
check("คุนหมิง", "CES9640"); check("kmg", "CES9640"); check("phuket", "CSC3930"); check("CNX", "CSC3930"); check("เชียงใหม่", "CSC3930");   // the last two: one flies there, one comes from there
check("xyz999", undefined);
if (first("").length !== planes.length) { bad++; console.log("FAIL  nothing typed shows every aircraft"); }
const twice = Object.values(AIRLINES).map((a) => a[0]).filter((c, i, all) => c && all.indexOf(c) !== i); if (twice.length) { bad++; console.log("FAIL  one flight number code for two airlines: " + twice); }
console.log(bad ? `${bad} FAILED` : "THE SEARCH: ALL PASSED"); process.exit(bad ? 1 : 0);
