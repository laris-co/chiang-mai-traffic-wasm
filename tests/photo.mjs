// The photo of an aircraft, without network: which one is chosen, and how it is asked for.  bun tests/photo.mjs
import { photoOf, choose, plain, typeIn, SOURCES } from "../plugins/sky/photo.js";
let bad = 0; const check = (ok, text) => { console.log((ok ? "PASS  " : "FAIL  ") + text); if (!ok) bad++; };
const same = (got, want, text) => check(Object.is(got, want), text + (Object.is(got, want) ? "" : `: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`));

// Text out of HTML
same(plain('<a rel="nofollow" href="https://www.flickr.com/people/1@N05">Somebody</a> from Chiang Mai, Thailand'), "Somebody from Chiang Mai, Thailand", "a name without its link");
same(plain('<div class="fn value">\nTom &amp; Jerry&#39;s&nbsp;photos</div>'), "Tom & Jerry's photos", "signs written as HTML");
same(plain('Unknown author<span style="display: none;">Unknown author</span>'), "Unknown author", "hidden text stays away");
same(plain("<b>Me</b><script>alert(1)</script><style>b{}</style>"), "Me", "no scripts, no styles");
check(!/[<>]/.test(plain("&lt;img src=x onerror=alert(1)&gt; <<b>i> &#60;u&#x3e; <img src=x")), "never a < or a >, however it is written");
same(plain("ab\u202ecd\u0000e"), "ab cd e", "no signs that turn the writing round");
same(plain("&constructor; &unknown;"), "&constructor; &unknown;", "signs it does not know stay as they are"); same([...plain("ก".repeat(500))].length, 120, "a long text is cut"); same(plain(null) + plain(undefined), "", "nothing is no text");

// The type
for (const [type, text, want] of [
  ["A320", "Airbus A320-232 of Thai Smile", 1], ["A320", "Airbus 320 of Thai Smile", 1],
  ["A21N", "Airbus A321-251NX", 1], ["A20N", "Airbus A320-214", -1], ["A320", "Airbus A320neo", -1], ["A319", "Airbus A320", -1],
  ["B38M", "Boeing 737-8 MAX", 1], ["B38M", "Boeing 737-800", -1], ["B738", "Boeing 737 MAX 8", -1], ["B738", "Boeing 737-88L(WL)", 1], ["B739", "Boeing 737-9GPER(WL)", 1],
  ["B77L", "Boeing 777-F", 1], ["B738", "Boeing 737-4D7", -1], ["B738", "Boeing 737/8W", 1], ["B739", "737-800 and 737-900ER", 1], ["B77W", "Boeing 777-2D7", -1], ["B77W", "Boeing 777 - 2015", 1], ["B744", "Boeing 747-2D7B", -1], ["B78X", "Boeing 787-10", 1], ["B789", "Boeing 787-10", -1],
  ["A332", "Airbus A330 - 200", 1], ["A333", "Airbus A330-900neo", -1], ["A35K", "Airbus A350-1041", 1], ["A306", "Airbus A300B4-605R", 1], ["A310", "Airbus A310-304", 1], ["B788", "B787-8", 1], ["B789", "flight 4787, photo 17872", 0], ["A359", "Airbus A350-941", 1], ["A388", "A330 and A380", 1],
  ["AT76", "ATR 72-600", 1], ["AT76", "ATR 42-500", -1], ["E190", "Embraer 190", 0], ["", "Boeing 747", 0], ["A320", "taking off", 0],
  ["B38M", "b-1390-hainan-airlines-boeing-737-8-max", 1], ["A20N", "b-30cm-spring-airlines-airbus-a320-251n", 1],
]) same(typeIn(type, text), want, `${type || "no type"}, "${text}"`);

// The choice. One file as the API of Commons describes it:
const mine = "Airbus A320 of Somebody|HS-AAA (aircraft)";
const file = (title, { cats = mine, about = "", date = "2020-05-01 10:00", w = 3000, h = 2000, mime = "image/jpeg", licence = "CC BY-SA 4.0", terms = "https://creativecommons.org/licenses/by-sa/4.0", by = "Somebody", more = {}, src, page } = {}) => ({ title: "File:" + title, imageinfo: [{
  mime, width: w, height: h, thumbwidth: 500, thumbheight: Math.round((500 * h) / w),
  thumburl: src ?? "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/" + encodeURIComponent(title) + "/500px-photo.jpg?utm_source=x",
  descriptionurl: page ?? "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(title),
  extmetadata: Object.fromEntries(Object.entries({ Categories: cats, ImageDescription: about, DateTimeOriginal: date, LicenseShortName: licence, LicenseUrl: terms, Artist: by, ...more }).filter((e) => e[1]).map(([k, value]) => [k, { value }])) }] });
const good = file("HS-AAA (1).jpg", { date: "2019-02-23 07:16", about: "Airbus A320-232" }), took = (files, type = "A320", reg = "HS-AAA") => choose(files, reg, type)?.photo.title ?? null;
same(took([file("HS-AAA (0).jpg", { date: "2014-01-01" }), good, file("HS-AAA (2).jpg", { date: "2016-07-01" })]), "HS-AAA (1)", "the newest one");
for (const [what, f] of [
  ["a cockpit, told by its category only", file("HS-AAA (3).jpg", { cats: "Cockpits of Airbus A320|" + mine })], ["a cabin, told by its description only", file("HS-AAA (3).jpg", { about: "The cabin of the A320" })],
  ["a cabin in Swedish", file("Affärsklasskabinen i A320.jpg")], ["a cabin in French", file("HS-AAA (3).jpg", { about: "Intérieur" })], ["a cockpit in Polish", file("HS-AAA (3).jpg", { about: "Kokpit samolotu" })], ["a cabin in Thai", file("HS-AAA (3).jpg", { about: "ห้องโดยสารของเครื่องบิน" })],
  ["a tail", file("HS-AAA Tail.jpg")], ["an engine", file("HS-AAA (3).jpg", { cats: "CFM56 engines|" + mine })], ["the view from a seat", file("HS-AAA (3).jpg", { cats: "Views from aircraft|" + mine })], ["a wreck", file("Wreckage of HS-AAA.jpg")],
  ["a tall picture", file("HS-AAA (3).jpg", { w: 2000, h: 3000 })], ["a tiny picture", file("HS-AAA (3).jpg", { w: 640, h: 427 })], ["a drawing", file("HS-AAA.svg", { mime: "image/svg+xml" })],
  ["two aircraft, told by a second category", file("HS-AAA (3).jpg", { cats: "HS-BBB (aircraft) in Yak livery|" + mine })], ["two aircraft, told by a type", file("HS-AAA (3).jpg", { about: "Airbus A320", cats: "HS-THB (Airbus A350)|" + mine })],
  ["two aircraft, told by a count", file("HS-AAA (3).jpg", { cats: "Media needing categorization by operator (2 aircraft)|" + mine })],
  ["a view of an airport that names no aircraft", file("Moscow in May - 5.jpg", { cats: "Airbus A320 of Somebody at Moscow|" + mine })], ["an older aircraft with the same registration", file("HS-AAA (3).jpg", { cats: "Boeing 737-400 of Thai Airways|HS-AAA (aircraft)" })], ["a photo that names no type", file("HS-AAA (3).jpg", { cats: "HS-AAA (aircraft)" })], ["a photo of 1986", file("29-9-86 HS-AAA.jpg", { date: "1986-09-29", about: "Airbus A320" })],
  ["a licence that wants its whole text shown", file("HS-AAA (3).jpg", { licence: "GFDL 1.2" })], ["a licence against commerce", file("HS-AAA (3).jpg", { licence: "CC BY-NC 2.0" })], ["a photo by nobody", file("HS-AAA (3).jpg", { by: "<br>" })],
  ["a picture from elsewhere", file("HS-AAA (3).jpg", { src: "https://example.org/a.jpg" })], ["a picture without https", file("HS-AAA (3).jpg", { src: "http://upload.wikimedia.org/a.jpg" })], ["a page that is a script", file("HS-AAA (3).jpg", { page: "javascript:alert(1)" })], ["a file without data", { title: "File:HS-AAA (3).jpg" }],
]) { same(took([f, good]), "HS-AAA (1)", "not " + what); same(took([f]), null, "   nor when it is the only one"); }
const night = file("HS-AAA (4).jpg", { date: "2024-01-01", cats: mine + "|Airbus A320 at night" }), old = (y) => file(`HS-AAA (${y}).jpg`, { date: y + "-01-01" });
for (const date of ["0000-00-00 00:00", "2099-01-01", "some day"]) same(took([file("HS-AAA (0).jpg", { date }), old(2003)]), "HS-AAA (2003)", `"${date}" is not the newest`);
same(took([night, old(2010)]), "HS-AAA (2010)", "rather by day than fourteen years newer at night"); same(took([night, old(2008)]), "HS-AAA (4)", "   but not at any age"); same(took([night]), "HS-AAA (4)", "at night when there is no other"); check(choose([night], "HS-AAA", "A320").poor, "   and it is marked as poor");
same(took([file("HS-AAA (5).jpg", { date: "2020-04-10 20:14" }), good]), "HS-AAA (1)", "an evening one gives way to one a little older"); same(took([file("HS-AAA (5).jpg", { date: "2020-04-10 09:20:14" }), good]), "HS-AAA (5)", "   20 minutes past nine is not the evening"); same(took([file("HS-AAA (5).jpg", { date: "2020-04-10 22:22" }), good]), "HS-AAA (5)", "   nor is a clock that shows the time of London");
same(took([file("HS-AAA (9).jpg", { date: "2026-01-01", w: 4032, h: 3024 }), good]), "HS-AAA (1)", "not the whole wide picture of a phone"); same(took([file("HS-AAA (9).jpg", { date: "2026-01-01", w: 4032, h: 2268 }), good]), "HS-AAA (9)", "   but a part cut out of it");
same(took([file("HS-AAA (6).jpg", { cats: "Photographs by Mr Door|Taken with Nose 3|" + mine }), good]), "HS-AAA (6)", "the name of a photographer or a camera says nothing about the picture");
same(took([file("LOT Boeing 787 landing.jpg", { cats: "SP-AAA (aircraft)" }), file("Miami.jpg", { cats: "Boeing 787 of LOT|SP-AAA (aircraft)", date: "2024-01-01" })], "B788", "SP-AAA"), "LOT Boeing 787 landing", "the title names the type, the category the aircraft");
for (const type of ["E190", ""]) same(took([file("HS-AAA (3).jpg", { cats: "HS-AAA (aircraft)" })], type), "HS-AAA (3)", `${type || "no type"}: when it cannot tell the type, the registration must do`);
const p = choose([file("HS-AAA (7).jpg", { by: '<a href="//commons.wikimedia.org/wiki/User:X">Somebody</a>', licence: "CC0", terms: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", date: '<time datetime="2011-05-01T11:23">1 May 2011</time>' })], "HS-AAA", "A320").photo;
same(JSON.stringify(p), JSON.stringify({
  src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/HS-AAA%20(7).jpg/500px-photo.jpg?utm_source=x", width: 500, height: 333,
  by: "Somebody", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  page: "https://commons.wikimedia.org/wiki/File:HS-AAA%20(7).jpg", from: "Wikimedia Commons", exact: true, title: "HS-AAA (7)", date: "2011-05-01",
}), "everything the card needs");
const q = choose([file("HS-AAA (8).jpg", { more: { Attribution: "Photo: <b>Some Body</b>" }, licence: "Public domain", terms: "", date: "Taken on 17 August 2024" })], "HS-AAA", "A320").photo;
same(q.by, "Photo: Some Body", "named as the photographer wants it"); same(q.licenceUrl, q.page, "no address of a licence: the page of the photo explains it"); same(q.date, "2024-08-17", "a date in words"); same(choose([file("HS-AAA (8).jpg", { date: "April 2012 date QS:P571,+2012-04-00T00:00:00Z/10" })], "HS-AAA", "A320").photo.date, "2012-04-01", "a date without its day");
same(choose(undefined, "HS-AAA", "A320"), null, "no files, no photo");

// Asking. fetch, the clock and the time limit are stand-ins; the limits run a hundred times faster.
const clock = Date.now, timeout = AbortSignal.timeout.bind(AbortSignal), limits = []; let late = 0, asked = [], open = 0, most = 0, answer = () => ({});
Date.now = () => clock() + late; AbortSignal.timeout = (ms) => { limits.push(ms); return timeout(Math.ceil(ms / 100)); };
globalThis.fetch = async (url, { signal } = {}) => {
  const u = new URL(url); asked.push(u); most = Math.max(most, ++open); try { await new Promise((r) => setTimeout(r, 2)); const a = await answer(u, signal); return a instanceof Response ? a : Response.json(a); } finally { open--; }
};
const about = (u) => (u.host === "commons.wikimedia.org" ? u.searchParams.get("gcmtitle").slice(9, -11) : u.pathname.split("/").slice(-2).join("/")), plane = (n) => ({ reg: "HS-" + n, type: "A320", id: "88084c" });
const has = (u) => ({ query: { pages: [file(about(u) + " (1).jpg", { cats: "Airbus A320|" + about(u) + " (aircraft)" })] } }), fresh = () => { late += 3600e3; asked = []; };
answer = has;
const [a, b] = await Promise.all([photoOf(plane("AAA")), photoOf({ reg: " hs-aaa ", type: "a320" })]);
same(a?.title, "HS-AAA (1)", "found by its registration"); check(a === b && asked.length === 1, "asked for twice at the same time is one question"); same(await photoOf(plane("AAA")), a, "remembered"); same(asked.length, 1, "   without asking again");
check(asked[0].href.startsWith("https://commons.wikimedia.org/w/api.php?") && asked[0].searchParams.get("origin") === "*" && asked[0].searchParams.get("iiurlwidth") === "500", "a question that a web page may ask, for a width that Wikimedia serves");
check(Object.isFrozen(a), "a card cannot change what the next card gets");
fresh(); await Promise.all(["BAA", "BAB", "BAC", "BAD"].map((n) => photoOf(plane(n)))); same(asked.map(about).join(" "), "HS-BAA HS-BAD HS-BAC HS-BAB", "one after the other, the latest wish first"); same(most, 1, "never two at a time");
fresh(); answer = () => ({ batchcomplete: true }); same(await photoOf(plane("CAA")), null, "no category, no photo"); await photoOf(plane("CAA")); same(asked.length, 1, "   remembered too"); late += 13 * 3600e3; await photoOf(plane("CAA")); same(asked.length, 2, "   but not for ever");
const below = (...names) => (u) => ({ query: { pages: u.searchParams.get("gcmtitle") === "Category:HS-CBA (aircraft)" ? names.map((n) => ({ ns: 14, title: "Category:HS-CBA (" + n })) : [file("HS-CBA in " + u.searchParams.get("gcmtitle").slice(16, 24) + ".jpg", { cats: (u.searchParams.get("gcmtitle").includes("livery") ? "Airbus A320|" : "") + u.searchParams.get("gcmtitle").slice(9) })] } });
for (const [type, names, want, text] of [["A359", ["Hawker Siddeley HS 748)", "Airbus A350)"], "HS-CBA in (Airbus", "two aircraft had this registration: the category with the right type"], ["", ["Hawker Siddeley HS 748)", "Airbus A350)"], undefined, "   none of them when the type is not known"], ["B738", ["Airbus A330)", "Airbus A350)"], undefined, "   nor when both are other types"], ["A320", ["aircraft) with King Power livery"], "HS-CBA in (aircraf", "photos only in the category of its special colours"]]) {
  fresh(); late += 13 * 3600e3; answer = below(...names); same((await photoOf({ reg: "HS-CBA", type }))?.title, want, text); check(asked.length === (want ? 2 : 1), `   with ${want ? "two questions" : "one question"}`);
}
fresh(); answer = () => new Response("slow down", { status: 429, headers: { "retry-after": "60" } }); same(await photoOf(plane("DAA")), null, "429: no photo now");
answer = has; await photoOf(plane("DAB")); late += 40e3; await photoOf(plane("DAC")); same(asked.length, 1, "   and no question while the source wants its rest"); late += 21e3; same((await photoOf(plane("DAA")))?.title, "HS-DAA (1)", "   a minute later it is asked again");
fresh(); limits.length = 0; answer = (u, signal) => new Promise((_, no) => signal.addEventListener("abort", () => no(signal.reason))); same(await photoOf(plane("EAA")), null, "no answer: no photo"); check(limits.length === 1 && limits[0] > 0 && limits[0] <= 6000, `   after ${limits[0] / 1000} s at the most`);
for (const [n, what, f] of [["FAA", "a network error", () => { throw new TypeError("Failed to fetch"); }], ["FAB", "an error in the answer", () => ({ error: { code: "busy" } })], ["FAC", "an error of the server", () => Response.json({}, { status: 503 })], ["FAD", "a page in place of data", () => new Response("<html>")], ["FAE", "null", () => null]]) {
  fresh(); answer = f; same(await photoOf(plane(n)), null, "no photo after " + what); fresh(); answer = has; same((await photoOf(plane(n)))?.title, `HS-${n} (1)`, "   but it is asked again later");
}
fresh(); answer = () => ({ query: { pages: [null, 1, {}, { imageinfo: [{}] }, file("HS-FAF (1).jpg", { cats: "Airbus A320|HS-FAF (aircraft)" })] } }); same((await photoOf(plane("FAF")))?.title, "HS-FAF (1)", "the photo among files without sense");
fresh(); answer = has;
for (const x of [undefined, null, {}, 7, { reg: "" }, { reg: "../../x" }, { reg: "A|B" }, { reg: {} }, { reg: Object.create(null) }, { reg: "HS-AAA (aircraft)|x" }])
  same(await photoOf(x), null, "no photo and no question for " + (x && x.reg !== undefined ? "reg " + (typeof x.reg === "string" ? JSON.stringify(x.reg) : "that is no text") : JSON.stringify(x)));
same(asked.length, 0, "   really none");

// planespotters.net: the example of its own description, with other names
const spot = (over = {}) => ({ photos: [{
  id: "1", thumbnail: {}, thumbnail_large: { src: "https://t.plnspttrs.net/1/1_a_280.jpg", size: { width: 420, height: 280 } },
  link: "https://www.planespotters.net/photo/1/hs-gaa-some-airline-airbus-a320-232-wl?utm_source=api", photographer: "Some Body", ...over,
}] });
const both = (commons, spotted) => (u) => (u.host === "commons.wikimedia.org" ? commons(u) : spotted), none = () => ({}); globalThis.document = {};
fresh(); answer = both(none, spot()); same(await photoOf(plane("GAA")), null, "planespotters.net is off"); same(asked.length, 1, "   and is not asked");
SOURCES.planespotters = true; fresh(); late += 13 * 3600e3; const s = await photoOf(plane("GAA"));
same(asked.map((u) => u.href).at(-1), "https://api.planespotters.net/pub/photos/hex/88084C", "switched on, it is asked by the 24-bit address");
same(JSON.stringify(s), JSON.stringify({
  src: "https://t.plnspttrs.net/1/1_a_280.jpg", width: 420, height: 280, by: "© Some Body", licence: "All rights reserved", licenceUrl: "https://www.planespotters.net/photo/api",
  page: "https://www.planespotters.net/photo/1/hs-gaa-some-airline-airbus-a320-232-wl?utm_source=api", from: "planespotters.net", exact: true, title: "", date: "",
}), "its addresses go on as they came, and the photographer is named");
for (const [what, over] of [
  ["another registration", { link: "https://www.planespotters.net/photo/1/hs-gab-some-airline-airbus-a320-232-wl" }],
  ["another type", { link: "https://www.planespotters.net/photo/1/hs-gaa-some-airline-boeing-737-4d7" }],
  ["a tall picture", { thumbnail_large: { src: "https://t.plnspttrs.net/1/1.jpg", size: { width: 187, height: 280 } } }],
  ["a picture from elsewhere", { thumbnail_large: { src: "https://example.org/1.jpg", size: { width: 420, height: 280 } } }],
  ["a photo by nobody", { photographer: "" }],
]) { fresh(); late += 13 * 3600e3; answer = both(none, spot(over)); same(await photoOf(plane("GAA")), null, "not with " + what); }
fresh(); answer = both(has, spot()); same((await photoOf(plane("GAC")))?.from, "Wikimedia Commons", "the free photo first"); same(asked.length, 1, "   then the other source is not asked");
const dark = (u) => ({ query: { pages: [file(about(u) + " (1).jpg", { cats: "Airbus A320 at night|" + about(u) + " (aircraft)" })] } });
fresh(); late += 13 * 3600e3; answer = both(dark, spot()); same((await photoOf(plane("GAA")))?.from, "planespotters.net", "a poor free photo gives way"); fresh(); answer = both(dark, { photos: [] }); same((await photoOf(plane("GAD")))?.title, "HS-GAD (1)", "   unless the other source has none");
fresh(); answer = both(() => { throw new TypeError("Failed to fetch"); }, spot({ link: "https://www.planespotters.net/photo/1/hs-gae-some-airline-airbus-a320-232-wl" })); same((await photoOf(plane("GAE")))?.from, "planespotters.net", "one source is down: the other one helps");
delete globalThis.document; fresh(); answer = both(none, spot()); await photoOf(plane("GAF")); same(asked.length, 1, "a program that is no web page does not ask planespotters.net");
console.log(bad ? `${bad} FAILED` : "THE PHOTO: ALL PASSED"); process.exit(bad ? 1 : 0);
