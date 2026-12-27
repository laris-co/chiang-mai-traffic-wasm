// What is on its way: a pill over the map with light running through it from the left, as lanterns are lit one after the other. The words say what
// comes, the light how much of it is here, counted byte by byte, and the line below how many megabytes that is. (From our cat game, which lights the
// lanterns of Chiang Mai while the city loads.)
//
// makeLoading(el), el with a <b> and a <small>, gives:
//   watch(response, words, size)   the answer of a fetch, the same again, but counted while somebody reads it. size: its length once unpacked, when the
//                                  server packs it and so does not say it
//   busy(words)                    work that is no download: { part(0 to 1, line), done() }
// One thing is shown at a time, the one that has taken longest. What is here within a blink is never shown.
const BLINK = 280, mb = (n) => (n / 1e6).toFixed(1);

export function makeLoading(el, { now = () => performance.now(), later = (f, ms) => setTimeout(f, ms) } = {}) {
  const tasks = new Set(), [words, line] = [el.querySelector("b"), el.querySelector("small")]; let shown = "", soon = false; el.hidden = true;
  function paint() {
    let t = null; for (const q of tasks) if (!t || q.since < t.since) t = q;
    const wait = t ? BLINK - (now() - t.since) : 0; if (t && wait > 0 && el.hidden) { if (!soon) { soon = true; later(() => { soon = false; paint(); }, wait); } return; }
    if (!t) { el.hidden = true; shown = ""; return; }
    const p = t.part === null ? null : Math.max(0, Math.min(1, t.part)), key = `${t.words} ${p === null ? "" : Math.floor(p * 100)} ${t.line}`; if (key === shown) return; shown = key;
    words.textContent = p === null || p >= 1 ? t.words : `${t.words} ${Math.floor(p * 100)}%`; line.textContent = t.line; el.hidden = false; el.classList.toggle("sway", p === null);   // sway: nobody knows how much there is: the light goes to and fro
    el.style.setProperty("--load", `${((p ?? 0.3) * 100).toFixed(1)}%`); el.setAttribute("aria-label", t.words); if (p === null) el.removeAttribute("aria-valuenow"); else el.setAttribute("aria-valuenow", String(Math.floor(p * 100)));
  }
  function busy(words) {
    const t = { words, part: null, line: "", since: now() }; tasks.add(t); paint();
    return { part(p, line = "") { if (tasks.has(t)) { t.part = p; t.line = line; paint(); } }, done() { if (tasks.delete(t)) paint(); } };
  }
  function watch(response, words, size = 0) {
    if (!response.ok || !response.body) return response; const h = response.headers, total = size || (h.get("content-encoding") ? 0 : +h.get("content-length") || 0), t = busy(words), reader = response.body.getReader(); let got = 0;
    const count = () => t.part(total ? got / total : null, total ? `${mb(Math.min(got, total))} จาก ${mb(total)} MB` : `${mb(got)} MB`); count();
    const body = new ReadableStream({
      async pull(to) { try { const { done, value } = await reader.read(); if (done) { t.done(); to.close(); } else { got += value.length; count(); to.enqueue(value); } } catch (e) { t.done(); to.error(e); } },
      cancel(why) { t.done(); return reader.cancel(why); },
    });
    return new Response(body, { status: response.status, statusText: response.statusText, headers: h });
  }
  return { watch, busy };
}
