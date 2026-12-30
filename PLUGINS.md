# Plugins

The page is a map with a camera. Everything else on it is a plugin: one folder, with a page of its own in the panel, views over
the map and things in the scene. People switch plugins on and off on the page "ปลั๊กอิน". What a plugin added is taken away when
it is switched off, and a plugin that breaks is switched off by itself while the others go on.

`traffic`, `sky`, `airport`, `temples`, `drone-zones`, `satellite`, `sun` and `solar` are plugins like any other. Begin with `plugins/lanterns/`: about a hundred lines
with a page, a view and thousands of moving things in one draw call. Read the others for full examples, and `web/host.js` for the host.

## A small one

```
docs/plugins/hello/plugin.json
docs/plugins/hello/index.js
```

```json
{ "api": 1, "name": "สวัสดี", "about": "ลูกบอลเหนือเมืองเก่า", "style": false }
```

```js
import { Mesh, SphereGeometry, MeshLambertMaterial } from "three";
export default function hello(host) {
  host.page.innerHTML = "<h1>สวัสดี</h1>";
  const ball = new Mesh(new SphereGeometry(200, 32, 16), new MeshLambertMaterial({ color: 0xe2452b }));
  host.group.add(ball);
  host.view("city");                                   // a view the map has already
  host.step((seconds, now) => ball.position.set(0, 500 + 200 * Math.sin(now / 600), 0));
}
```

Add `{ "id": "hello" }` to `docs/plugins/plugins.json`, reload: that is all, nothing has to be built. To keep it in this
repository, put the folder into `plugins/` and the line into `plugins/plugins.json`; `bun run build` then makes it small and
copies it to `docs/`.

## The folder

| File | |
|---|---|
| `plugin.json` | `api` (1), `name`, `about` (one line for the list), `icon` (lines on 24 × 24, as [Lucide](https://lucide.dev) writes them: `[["path", { "d": "…" }], …]`), `style: false` when there is no `style.css`, `menu: false` for a plugin that is only a layer on the map: it gets no tab |
| `index.js` | `export default function (host) { … }`, may be async. What it gives back, if anything, is called when the plugin is switched off |
| `style.css` | optional. Give your ids and classes a name of your own in front: `#sky-card` |
| `engine.ts` | optional. AssemblyScript, built into `engine.wasm`. An engine from elsewhere can come as a finished file, see [below](#an-engine-from-elsewhere) |
| `server.ts` | optional. What the web server answers under `plugins/<id>/`: `export default { "sky.json": (url) => new Response(…) }` |
| anything else | pictures, models, data: copied as they are |

It may import files of its own folder, `"three"` and `"three/addons/…"`. Those two come from the page (an import map says where),
so all plugins share one three.js. Other packages from npm are built into `index.js`. It must not import files of the page or of
another plugin: then the folder works on every page that has this host.

`plugins/plugins.json` says which plugins there are, in the order of the tabs: `{ "id": "sky", "on": true, "menu": true, "options": { … } }`. `menu` is only needed to overrule the plugin's own `plugin.json`.
`on` is the start; a visitor's own choice is remembered in the browser. A visitor may also take a plugin out of the menu and keep it on the map.
`?plugins=traffic,sky` in the address counts for that visit
only, `#sky` opens that page.

## `host`

**Where it is**

| | |
|---|---|
| `id`, `options`, `api` | its own name, its options from `plugins.json`, the version of this interface |
| `url(name)`, `file(name, as)` | the address of a file in its folder; its content (`as`: `"json"`, `"arrayBuffer"`, `"text"`, `"blob"`). `file(name, as, "กำลังตั้งวัด")`: with words the page shows them over the map while the file comes, with the percentage and the megabytes, as light that runs through a lantern pill |
| `watch(answer, words)`, `busy(words)` | the same for an answer of `fetch` that you read yourself, and for work that is no download: `{ part(0 to 1, line), done() }` |
| `map` | `xz(lat, lon)` → `[x, z]`, `latLon(x, z)`, `box`, `K` (the size of the map over 1,650 m), `CX`, `CZ`, `city` (roads, water, …), `strip(lines, width)` → a flat geometry along lines, `houses` (the outlines and heights of all buildings, once they are here), `tint(fn)`: `fn(i, colour)` may change the colour of house `i`, gives a function that ends it, `without(outlines, touch)`: no plain houses with their middle there (`touch`: nor any that reaches in), gives a function that brings them back, `ground` |
| `scene`, `camera`, `controls`, `canvas`, `stage`, `gpu` | three.js and the page; `gpu` is `"webgl"` or `"webgpu"` |

Metres everywhere: x to the east, y up, z to the south, (0, 0) the middle of the old city.

**What it adds** (all of it is taken away again)

| | |
|---|---|
| `group` | its own `THREE.Group`. Everything in 3D goes in here; the host frees geometries, materials and textures |
| `page` | its element in the panel |
| `layer` | its element over the map, for cards and dialogs |
| `view({ id, name, icon, … })` | a button over the map. `enter(from, …)` and `leave(to)`; `move(seconds, now)` every frame, give `true` when it moved the camera (in such a view the left button turns round what it follows instead of moving the map); `drag(dx, dy)`: the hand no longer moves the camera but calls this; `touch()`: a hand is on the map; `hidden: true` and `under: "id"` for a view without a button of its own; `alone: true`: it brings a scene of its own with `over`, and the map is not drawn. `view("city")` borrows a view of the map |
| `bar(html, icons)` | a second row of buttons (`<div class="choice">`), set `hidden` on what it gives |
| `label(class, x, y, z, keep)` | a name in the picture; `keep`: no gate name may cover it. When its text is moved away from its place by CSS, put that element into `label.box`: then every other name stays out from under it |
| `painted(geometry, colour, order)` | something flat on the ground. Order: ground 0, map 1, parks 2, water 3, small roads 4, main roads 5, arrows 6, a route 7 |
| `hint(text)`, `credit(html)`, `meter(html)`, `fact(kind, html)` | the dark line at the lower edge; the credit line; lines behind the fps button; a few words on the page "ข้อมูล" that say what is `จริง` (real), `ประมาณ` (estimated), `ค้นมา` (looked up) or `สมมติ` (made up); all of one kind stand in one row |
| `step(fn)` | every frame, first: `fn(seconds, now)`, at most 0.05 s. Move things here |
| `draw(fn)` | every frame, when the camera is in its place: `fn(now)`. Put what is drawn in its place here |
| `over(scene, camera)` | from `draw`: a second scene on top of this picture |
| `pick(fn)` | `fn(x, y, click)`: `true` when something of its own lies under the pointer. `click` says that it was tapped |
| `every(ms, fn)`, `later(ms, fn)`, `listen(target, type, fn)` | timers and listeners that end with the plugin |
| `give(name, value)`, `ask(name)` | offer something to other plugins; ask for it (`undefined` when nobody offers it). `sky` gives `aircraft` and `radar`, `satellite` gives `ground` (`heightAt(x, z)`), `airport` gives `airport`, `solar` gives `sky-program`: a function that promises its compiled calculator (`WebAssembly.Module`), fetched when somebody first asks. Start a copy of your own from it, and ask again when you need it: a plugin that is switched off gives nothing |

**What it does**

| | |
|---|---|
| `go(view, …)`, `open(page)`, `at()`, `mine()` | go to a view, open a page; the view that is on; does the picture belong to this plugin now? |
| `fly({ pos, target })` | the camera glides there |
| `range({ far, fog, max, near, haze, sun })`, `range(null)` | the camera may go further out than the city needs; `haze` is the colour in which the distance disappears, `sun` where the light comes from: `[x, y, z, strength]` |
| `time(ms)`, `now()` | the view that is on shows this moment (`null`: the present); the moment that is shown. What goes by the clock, like the number of vehicles, uses `now()` |
| `toggle(change)` | its tab is a switch as well, with a small one in its corner. The first tap opens the page and calls `change(true)`: put your layer on the map. Each further tap on the open tab switches it off or on. The layer stays while the visitor looks at other pages. Gives a function that switches it from inside: `const flip = host.toggle(change); flip(true)` |
| `menu(show)` | `false`: from now on this plugin is only a layer on the map, without a tab; `true`: it has one. Without `show` it says how it is. What the visitor has chosen in the list counts more. A view of such a plugin still works, by a tap on the map or by `go` |
| `calm()` | `true`: this visitor wants the camera to be there at once, without a glide (their computer asks for less motion, or they have chosen it on the page "ข้อมูล") |
| `cover(points)` | something of its own, twice as many points high, covers the lower part of the map: the picture moves up by so many points, and the hint and the pills stand above it. `0` when it is gone |
| `panel(want)` | without `want`: `{ is, side }`, the panel is `"open"`, `"fold"` (folded away) or `"full"` (most of the page), and lies `"left"` of the map or `"below"` it on an upright screen. Beside the map it begins open; below it, where it would take the map's place, it begins folded, and a tap on a tab shows its place on the map without opening it (a page without any view opens it). With one of the three words it asks for that and gives `true` or `false`. Only while its own page or view is on, and what the person has done by hand stays until they touch something else |
| `missing(text)`, `ready()` | it cannot work here (its page goes away, the list says why); now it can |
| `param(name)`, `keep(name, value)`, `reload(name, value)` | the address: read, write, write and load again |
| `remove(object)`, `fill(element, icons)`, `svg(icon)`, `lit(button, on)`, `wide()`, `alive()` | take one thing out of the scene and free it; put icons in place of `<i data-icon="…">`; an icon; mark a button; how much further away a narrow picture is taken from; is the plugin still on? |

## An engine from elsewhere

The engine of a plugin may come from another repository, also from one that is not open. Then the plugin carries only the finished
WebAssembly file, and a small sheet beside it, as `plugins/solar/` does:

```json
{ "name": "sky", "version": "26.12.27-alpha.1143", "abi": 1, "target": "wasm",
  "artifact": { "path": "sky.box", "sha256": "…", "bytes": 111518 }, "imports": [], "exports": ["sky_abi", "sky_set", "sky_get", …] }
```

What makes that a fair thing to ask of a visitor (`plugins/solar/engine.js` is a full example):

- **Plain numbers in and out.** Exported functions with `i32` and `f64`, no glue code, no shared memory. Then anything can call it: a page,
  another WebAssembly program, a program on a computer.
- **It imports nothing.** `WebAssembly.Module.imports(module)` is empty, and the page refuses it otherwise. Such a program can calculate; it
  cannot read the page, the network or a file.
- **The file is the one that was released.** The page compares its SHA-256 with the sheet before it starts it, and `<name>_abi()` with the number
  it was written for.
- **It is checked from outside.** A test compares its answers with a source anybody can ask.
- **A lock, if you want one.** `sky.box` is the program under AES-256-GCM (`box.js`). A page that opens it for everybody carries the key, so this
  keeps the file from being read at a glance, not from somebody who wants to. Where only some may use it, lock it with words and ask for them.

## Check it

`bun run check` looks at the folder of every plugin. `bun tests/layout.mjs` opens every page, view and card in Google Chrome on 14 screens, with scroll bars that take
room as they do on a computer with a mouse, and names what is cut, broken in two lines or on top of something else.

## On another page

`web/host.js` knows nothing of Chiang Mai. A page with a three.js scene, an import map for `three` and the handful of elements that
`makeHost` asks for can take the folder `docs/plugins/sky` as it is.
