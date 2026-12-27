// A photo of the aircraft that was picked. The visitor's browser asks for it itself, only when a card opens, one aircraft at a
// time, and remembers the answer. It shows this very aircraft: the photo is filed under its registration. When there is no
// such photo the answer is null, because a wrong aircraft is worse than none.
//
//   Wikimedia Commons   free licences. An aircraft with photos there has a category of its own: "HS-TXH (aircraft)". Two that had
//                       the same registration, one after the other, have one each below it: "HS-THB (Airbus A350)".
//                       https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia
//   planespotters.net   all rights reserved, but its photo API lets a web page show a small copy: https://www.planespotters.net/photo/api
//                       Off until a person has read that page. It turns programs away, so when this was written only the copy of
//                       18 December 2026 in the Internet Archive could be read. What it asks for is done here.
//
// Both want the same of the card: `by` and `licence` readable next to the photo, the photo a plain link to `page` (no
// rel="nofollow"), and the picture loaded from `src` as it is, never stored or sent on.
export const SOURCES = { commons: true, planespotters: false };

const LIMIT = 6000, KEEP = 12 * 3600e3;   // ms: for one aircraft; how long an answer is good (planespotters.net allows 24 hours)
const WIDE = 500;                         // Wikimedia serves some widths only, 330, 500, 960: https://www.mediawiki.org/wiki/Common_thumbnail_sizes
const PICTURES = ["thumb.wikimedia.org", "upload.wikimedia.org", "cdn.planespotters.net", "t.plnspttrs.net"], PAGES = ["commons.wikimedia.org", "www.planespotters.net"];
const at = (url, hosts) => { try { const u = new URL(url); return u.protocol === "https:" && hosts.includes(u.host) && !u.username ? String(url) : ""; } catch { return ""; } };

// Names and titles arrive as HTML. Only text goes on, and no < or >, so that it stays text wherever it is put.
const SIGNS = { __proto__: null, amp: "&", quot: '"', apos: "'", nbsp: " ", lt: " ", gt: " " };
export function plain(html, most = 120) {
  const t = String(html ?? "").replace(/<(style|script)\b[\s\S]*?<\/\1\s*>|<(\w+)[^>]*display:\s*none[\s\S]*?<\/\2\s*>/gi, "").replace(/<\/?(br|p|div|li|tr|td)\b[^>]*>/gi, " ").replace(/<[^>]*>/g, "")
    .replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (all, d, h, name) => (name ? SIGNS[name.toLowerCase()] ?? all : String.fromCodePoint(Math.min(d ? +d : parseInt(h, 16), 0x10ffff))))
    .replace(/[<>\p{Cc}\u200e\u200f\u202a-\u202e\u2066-\u2069]/gu, " ").replace(/\s+/g, " ").trim(), c = [...t];
  return c.length > most ? c.slice(0, most - 1).join("").trimEnd() + "…" : t;
}

// Is it the right type? A registration can have been on another aircraft before: HS-TBD, an A330 today, was a 737 in 1986.
// "A21N" stands in titles as A321, "B38M" as 737; the series is the 8 of 737-800 or 737-8 MAX, the 3 of A330-300 or A330-343.
const family = (t) => (/^A(19|20|21)N$/.test(t) ? "3" + t.slice(1, 3) : /^A3[12]\d$/.test(t) ? t.slice(1) : /^A3\d\w$/.test(t) ? t.slice(1, 3) + "0" : /^B3[789X]M$/.test(t) ? "737" : /^B7\d\w$/.test(t) ? `7${t[2]}7` : /^AT[47]\w$/.test(t) ? (t[2] === "4" ? "42" : "72") : "");
const series = (t) => (/^(B7\d|A3[03-8])\d$/.test(t) ? t[3] : /^B3\dM$/.test(t) ? t[2] : { B77W: "3", B77L: "2", B78X: "1", B3XM: "1", A35K: "1" }[t] ?? "");
const NAMED = /(?:\bA|\bAirbus )[- ]?(3(?:[03458]0|1[089]|2[01]))(?!\d)|(?:^|[^\dA-Z])B?(7[0-8]7)(?!\d)|\bATR[- ]?(42|72)(?!\d)/gi;
const NEW = /\d ?neo\b|737.{0,4}MAX|A3[12]\d-[12][57]\dN/i, OLD = /A3[12]\d-[12][0-4]\d|737-[2-9][\dA-Z]{2}(ER)?\b/i;   // the A320neo and 737 MAX families, and those before them
export function typeIn(type, text) {   // 1: the text names this type, -1: another one, 0: none
  const named = [...text.matchAll(NAMED)].map((m) => m[1] || m[2] || m[3]), f = family(type), isNew = /^(A[12]\dN|B3[789X]M)$/.test(type);
  if (!type || !named.length) return 0;
  if (!named.includes(f) || (/^(319|32[01]|737)$/.test(f) && (isNew ? !NEW.test(text) && OLD.test(text) : NEW.test(text)))) return -1;
  const own = series(type), said = [...text.matchAll(new RegExp(f + "\\s?[-/]\\s?(?!(?:19|20)\\d\\d)(\\d)", "g"))].map((m) => m[1]);   // not the year in "Boeing 777 - 2015"
  return own && said.length && !said.includes(own) ? -1 : 1;
}

// The whole aircraft from outside. Commons says what else a picture shows in its title and its categories.
const INSIDE = /[ck]o(ck|k)pit|flight ?deck|[ck]abin|int[eé]ri(o|ö|eu)r|innenraum|кабин|机舱|客舱|客艙|機内|ห้องโดยสาร|ห้องนักบิน|\baisle|galley|lavator|on ?board|window (view|seat)|entertainment/i;   // in the description too, which can be in any language
const PART = /\b(seats?|meals?|pilots?|attendants?|crews?|views? from|engines?|nacelles?|noses?|tails?|(tail ?)?fins?|stabili[sz]ers?|landing gears?|undercarriages?|wheels?|(aircraft |air)wings|wings? of|winglets? of|fuselages?|doors?|windows?|logos?(?! ?jet)|details?|close-?ups?|drawings?|diagrams?|models?|simulators?|wreck\w*|crash\w*|accidents?|incidents?|scrap\w*)\b/i;
const POOR = /\bnight\b|blur|out of focus|watermark|retouched|bottom views|silhouette|\bgates?\b|boarding|iphone|samsung|smartphone/i;   // dark, half hidden or far away
const day = (s) => { const a = /(19|20)\d\d-\d\d-\d\d/.exec(s)?.[0].replaceAll("-00", "-01"), b = /\d{1,2} [A-Z][a-z]+ \d{4}/.exec(plain(s))?.[0], t = Date.parse(a ?? b + " UTC"); return t < Date.now() + 864e5 ? new Date(t).toISOString().slice(0, 10) : ""; };   // "2019-02-23 07:16", "2019-02-00", "Taken on 17 August 2024"; none for nonsense and for the future

export function choose(files, reg, type) {   // the newest good photo among the files of a category: { photo, poor } or null
  let best = null, top = -Infinity; const name = new RegExp("(^|[^A-Z0-9])" + reg.replaceAll("-", "[- ]?") + "(?![A-Z0-9])", "i");
  for (const f of files ?? []) {
    const i = f?.imageinfo?.[0], m = i?.extmetadata ?? {}, raw = (k) => m[k]?.value ?? ""; if (!i || i.mime !== "image/jpeg") continue;
    const title = plain(String(f.title).replace(/^File:|\.\w+$/g, ""), 400), about = plain(raw("ImageDescription"), 4000), kinds = plain(raw("Categories"), 9000).split("|");
    const wide = i.width / i.height; if (!(wide >= 1.2 && wide <= 3) || i.width < 800) continue;
    if (kinds.some((c) => (/^[A-Z0-9-]+ \((aircraft|Airbus|Boeing|ATR)\b/.test(c) && !c.startsWith(reg + " (")) || /\([2-9] aircraft\)/.test(c))) continue;   // two aircraft: which one is it?
    const shows = title + "|" + kinds.filter((c) => !/^(Photo|Image|File|Taken|Upload)/i.test(c)).join("|");   // without "Photographs by Mr Wing"
    if (INSIDE.test(shows + "|" + about) || PART.test(shows) || typeIn(type, shows + "|" + about) < (family(type) ? 1 : 0)) continue;
    const called = name.test(title + "|" + about); if (!called && typeIn(type, title + "|" + about) < 1) continue;   // a view of an airport, with the aircraft somewhere in it
    const licence = plain(raw("LicenseShortName")), by = plain(raw("Attribution") || raw("Artist")); if (!by || !/^(CC0|CC BY(-SA)? \d|Public domain)/i.test(licence)) continue;   // others want their whole text next to the photo
    const src = at(i.thumburl, PICTURES), page = at(i.descriptionurl, PAGES), terms = String(raw("LicenseUrl")).replace(/^(http:)?\/\//, "https://"); if (!src || !page || !(i.thumbwidth > 0 && i.thumbheight > 0)) continue;
    const phone = [4032, 5712, 8064].includes(i.width) && i.width * 3 === i.height * 4;   // the whole picture of a phone, which has a wide lens: the aircraft is small in it
    const taken = raw("DateTimeOriginal"), date = day(taken), age = (Date.now() - Date.parse(date)) / 31557600e3, poor = !called || phone || POOR.test([title, about, ...kinds].join("|"));   // a poor photo counts as fifteen years older, one of the evening as three
    if (age > 25) continue;   // hardly anything that old still flies: it is an earlier aircraft with this registration
    const worth = (Date.parse(date) || 0) / 31557600e3 - (poor ? 15 : 0) - (/[ T](19|2[01]):\d\d/.test(taken) ? 3 : 0); if (worth <= top) continue;
    top = worth; best = { poor, photo: { src, width: i.thumbwidth, height: i.thumbheight, by, licence, licenceUrl: at(terms, ["creativecommons.org"]) || page, page, from: "Wikimedia Commons", exact: true, title, date } };
  }
  return best;
}

// One question to a source. After a failure it gets a rest, longer each time, and as long as it asks for itself (Retry-After).
const rest = new Map();
async function ask(url, until) {
  const host = new URL(url).host, had = rest.get(host) ?? { from: 0, times: 0 }; if (Date.now() < had.from) throw new Error(host + " has a rest");
  let wait = Math.min(5 * 2 ** had.times, 300);
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(Math.max(1, Math.min(LIMIT * 0.7, until - Date.now()))) });
    wait = Math.max(wait, Number(r.headers.get("retry-after")) || 0); if (!r.ok) throw new Error(host + " answered " + r.status);
    const d = await r.json(); if (!d || d.error) throw new Error(host + " sent an error"); rest.delete(host); return d;
  } catch (e) { rest.set(host, { from: Date.now() + wait * 1000, times: had.times + 1 }); throw e; }
}

const category = async (name, until) => (await ask("https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({   // maxage, smaxage: the browser and Wikimedia's own cache keep the answer for an hour
  origin: "*", action: "query", format: "json", formatversion: 2, maxage: 3600, smaxage: 3600, generator: "categorymembers", gcmtitle: "Category:" + name, gcmsort: "timestamp", gcmdir: "desc", gcmlimit: 50,
  prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: WIDE, iiextmetadatafilter: "Artist|Attribution|LicenseShortName|LicenseUrl|DateTimeOriginal|ImageDescription|Categories",
}), until)).query?.pages ?? [];
async function fromCommons({ reg, type }, until) {
  if (!reg) return null;
  const files = await category(reg + " (aircraft)", until), found = choose(files, reg, type); if (found) return found;
  const below = files.map((f) => String(f?.title).replace("Category:", "")).filter((t) => t.startsWith(reg + " (")), next = below.find((t) => typeIn(type, t) > 0) ?? below.find((t) => t.startsWith(reg + " (aircraft)"));   // "HS-THB (Airbus A350)", or "HS-ABR (aircraft) with ... livery"
  return next ? choose(await category(next, until), reg, type) : null;
}

async function fromPlanespotters({ reg, type, id }, until) {   // its newest photo; by the 24-bit address it is never one of an older aircraft with the same registration
  if (typeof document === "undefined") return null;            // a program that is no web page would have to say who runs it
  const p = (await ask("https://api.planespotters.net/pub/photos/" + (id ? "hex/" + id : "reg/" + reg), until)).photos?.[0], t = p?.thumbnail_large, { width, height } = t?.size ?? {};
  const src = at(t?.src, PICTURES), page = at(p?.link, PAGES), by = plain(p?.photographer), name = /\/photo\/\d+\/([^/?#]+)/.exec(page)?.[1] ?? "";   // hs-txh-thai-airways-airbus-a320-232-wl
  if (!src || !by || !(width >= height * 1.2) || (reg && !name.startsWith(reg.toLowerCase() + "-")) || typeIn(type, name) < 0) return null;
  return { poor: false, photo: { src, width, height, by: "© " + by, licence: "All rights reserved", licenceUrl: "https://www.planespotters.net/photo/api", page, from: "planespotters.net", exact: true, title: "", date: "" } };
}

async function look(plane) {   // { photo, sure }: not sure when a source did not answer
  const until = Date.now() + LIMIT; let best = null, sure = true;
  for (const from of [SOURCES.commons && fromCommons, SOURCES.planespotters && fromPlanespotters]) {
    if (!from || (best && !best.poor)) continue;
    try { const found = await from(plane, until); if (found && (!best || !found.poor)) best = found; } catch { sure = false; }
  }
  return { photo: best && Object.freeze(best.photo), sure: sure || Boolean(best) };
}

const known = new Map(), line = []; let busy = false;
async function work() {   // one at a time; what was asked for last goes first, because its card is the one that is open
  if (busy) return; busy = true;
  for (let job; (job = line.pop()); ) { const { photo, sure } = await look(job).catch(() => ({ photo: null, sure: false })); if (!sure) known.delete(job.key); job.done(photo); }
  busy = false;
}

// Takes { reg: "HS-TXH", type: "A320", id: "88084c" } as in sky.json. Gives { src, width, height, by, licence, licenceUrl, page,
// from, exact, title, date }: all text is plain, title and date ("2019-02-23") can be empty, exact is always true, because a
// photo of another aircraft of the same type is not offered. Never throws: no photo, no answer and nonsense are all null.
// It may be called as often as the card is painted: the answer comes from memory, and after a failure it is tried again.
export async function photoOf(plane) {
  try {
    const word = (v, ok) => { const s = String(v ?? "").trim().toUpperCase(); return ok.test(s) ? s : ""; };
    const reg = word(plane?.reg, /^[A-Z0-9][A-Z0-9-]{1,9}$/), type = word(plane?.type, /^[A-Z0-9]{2,4}$/), id = word(plane?.id, /^[0-9A-F]{6}$/), key = reg || id; if (!key) return null;
    const had = known.get(key); if (had && Date.now() - had.at < KEEP) return await had.photo;
    const photo = new Promise((done) => line.push({ key, reg, type, id, done })); known.set(key, { at: Date.now(), photo }); work(); return await photo;
  } catch { return null; }
}
