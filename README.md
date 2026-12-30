# Chiang Mai traffic in WebAssembly

Up to 30,000 made-up vehicles find their own way through the real streets of Chiang Mai, Thailand, in your browser. The
traffic engine is a WebAssembly file of 8 kB that imports nothing. It has a twin in plain JavaScript that gives the same
result, bit for bit.

**Demo: https://laris-co.github.io/chiang-mai-traffic-wasm/** (the page is in Thai)

![The old city of Chiang Mai in 3D with made-up traffic on its streets](web/og.jpg)

## What you can do on the page

- Move over the city as on any map: drag to move, drag with the right button or with Ctrl (⌘) to turn and tilt, the wheel zooms to the pointer.
  W A S D or the arrows move, Q and E turn, R and F tilt, + and - zoom. One finger moves, two turn and zoom. The mountains can be visited too.
- Tap any vehicle to follow it: with a satellite and its beam, an airliner, a fighter jet or a drone. Its route is drawn in blue.
- Press "มุมโดรน" for the view from a drone: low behind the vehicle, turning with it. Drag and zoom work there too.
- Press "ท้องฟ้า" for the **live sky**: the real aircraft around Chiang Mai right now, on a radar screen in 3D. Tap one for
  its card: where it comes from and goes to, a photo of it, type, height, speed, wind. From there let the map follow it, fly beside it, or sit in its cockpit, with the
  flight's real speed, height and direction on the screens. Esc goes one step back.
  This needs a server that knows the sky, see [The live sky](#the-live-sky); a plain copy of `docs/` does not show the button.
- Press **⌘K** (Ctrl K) to find a flight: call sign or flight number, city, airline, type or registration, in Thai or English, even with
  the wrong keyboard layout on. Enter shows it, Shift Enter sits down in its cockpit.
- Press "สนามบิน" for **Chiang Mai airport** in detail: runway, taxiways, stands and lights after the official charts, the terminal
  and the towers, who lands, who has just left, and who stands at which gate (that is a guess: receivers do not see behind the terminal). Behind the runway stands the real Doi Suthep.
- Press "วัด" for **four temples, scanned as they stand there**: Viharn Lai Kham at Wat Phra Singh, the great chedi of Wat Chedi Luang, the elephant chedi of Wat
  Chiang Man, and Wat Phra That Doi Suthep on its mountain, with the whole city below. Drag to walk round one, tap a place on it to go up to it, Esc goes one step back. The page says how long the shadow of the
  temple is at that moment, and where it points.
- Press "เขตบิน" for **where one may fly a drone**: the ring of 9 km round the airport in which one has to ask first. Tap any place to see what holds there. The zones are not
  complete: ask the aviation authority (CAAT) before every real flight.
- Press "ดาวเทียม" for the **real ground**: mountains and a satellite picture as far as 460 km, also under the radar and outside the
  cockpit. It can lie under the streets too.
- Press "แดดและเงา" for **sun and shade**: the shadow of every building and of the mountains at any time of any day, and how much light every roof
  and every street gets in a day or in a year, with ten years of sunlight measured by NASA's satellites. Tap a roof for its hours of sun, its
  kilowatt hours month by month and what a solar panel would make there.
- There, twelve arcs show the **ways of the Sun**, one for the 15th of each month, and a bold one the chosen day with the Sun on it.
- Press "ระบบสุริยะ" and look up: **the sky over Chiang Mai**, above the real city and the real Doi Suthep, with the names of the stars,
  the constellations and the planets in Thai, now, tonight or on any day from 1900 to 2100. Drag the slider and the day passes, from
  dawn to the stars. Tap a planet twice to fly there and see the **solar system** from outside; from the Earth one comes down again.
- Press "ผังราศี" for the **twelve signs of the zodiac** (Lahiri) as a ring over the city, tilted as it is at that moment, with the planets in it, and
  "ดาวจร" to set them beside those of a birth day. It calculates and foretells nothing; the day one types stays in the browser.
- Switch each of these off on the page "ปลั๊กอิน". "โคมลอย" waits there to be switched on: up to 5,000 made-up **lanterns** rise from Tha Phae Gate. It is one
  short file, a good place to begin when you want to write a plugin of your own.
- The number of vehicles goes **by the clock of Chiang Mai**: a thousand at three in the morning, twenty-four thousand on a Friday evening, thirty
  thousand before a feast. Drag the hour, choose a kind of day, or choose 2,000, 10,000 or 30,000. Let time run 1, 3 or 8 times as fast.
- Press the fps button for the details: frames a second, the time of the script and of the engine in one frame, a switch
  between WASM and JS, and one between WebGL and WebGPU where the browser has it.

The same choices work in the address:

| Address | What it does |
|---|---|
| `#sky` | opens that page |
| `?plugins=traffic,sky:layer` | only these plugins, for this visit; `:layer` keeps one on the map without a tab in the menu: `traffic`, `sky`, `airport`, `temples`, `drone-zones`, `satellite`, `sun`, `solar`, `lanterns` |
| `?photo=city` | the satellite picture under the streets as well |
| `?cars=30000` | how many vehicles, 1 to 30,000 |
| `?engine=js` | the JavaScript engine instead of WebAssembly |
| `?gpu=webgpu` | three.js with WebGPU instead of WebGL |
| `?eye=sat` | what follows a vehicle: `sat`, `plane`, `jet` or `drone` |
| `?fps=60` | at most this many frames a second, 10 to 240 |

## What is real and what is made up

| | |
|---|---|
| **Real** | Streets, one-way streets, street names, river, moat, parks, trees and city gates, from OpenStreetMap. The outlines of 117,289 buildings, from Overture Maps. |
| **Real, when the live sky is on** | Aircraft that send ADS-B: position, height, speed, direction, call sign and type, from adsb.lol. One that no receiver hears is missing. Between two reports the engine works out where it is. In its real length for its type, larger from more than 5 km away, all with the same shape. Not for navigation. |
| **Real** | The airport's runway, thresholds, stands and lights, from the Thai AIP of 24 December 2026; taxiways and building outlines, from OpenStreetMap. The mountains outside the city, from the Copernicus elevation model (one point per 50 m near the city, per 3.8 km at the rim), with a picture of Sentinel-2 on them. The places of Sun, Moon and planets, within 0.002° of NASA/JPL, and of all 989 stars brighter than 4.6. |
| **Real** | The shape and the colours of four temples, from scans that VR Siam and SphereView360 Thailand made from photographs and published between 2017 and 2021. They are much coarser here than the originals, and the light on them is that of the day they were photographed. How large they are and which way they face was measured on aerial pictures, in OpenStreetMap and in a published laser scan. |
| **Looked up** | Origin and destination, by the call sign, in the standing data of Virtual Radar Server, a list kept by volunteers that can be out of date; the photo, by the registration, on Wikimedia Commons. |
| **Estimated** | The heights of the buildings. Most (107,838) are read from Google's Open Buildings 2.5D Temporal set, which estimates them from satellite pictures of 2023; 1,210 come with the outline or its number of floors; 8,241 have none and are drawn 4.5 m high. |
| **Drawn by hand** | What the airport's buildings look like, after photographs; the grass; the colours of the sky and of the planets, which are also drawn larger than life until one is near, like the Sun and the Moon. |
| **Real, a mean of ten years** | How strong the sunlight is in each hour of each month, from NASA POWER (2016 to 2025): one figure for the whole city. The place of the Sun is worked out, within 0.01° of JPL. The shadows follow from it, from the heights of the buildings (mostly estimated, see below) and from the mountains; roofs count as flat, and only the trees of OpenStreetMap are there. |
| **Our own guess** | How full the streets are at each hour. Nobody publishes counts for Chiang Mai, so `plugins/traffic/hours.js` holds what we think: when people go to school and to work, home, to the market and out in the evening, on a working day, a Saturday, a Sunday and a feast. It is not a measurement. |
| **Made up** | Every vehicle, its colour, its trip and its speed, and how many there are of each kind. This is not the traffic of Chiang Mai, and it cannot tell you where the city is congested. |

Gold buildings are temples and other places of worship. Vehicles are drawn larger than life so that they can be seen. They
keep to the left and obey one-way streets; arrows on the road show which way those run. They do not stop at lights and do not give way to each other.

## Run it

You need [Bun](https://bun.sh).

```sh
bun install
bun run build    # web/ and plugins/ become docs/
bun run start    # http://127.0.0.1:4393/chiang-mai-traffic-wasm/
```

`docs/` holds the finished page as plain files. Any web server will do; GitHub Pages serves the folder as it is.

## How it works

```
web/            the map: streets, water, buildings, camera, the panel with its pages, and host.js, which runs the plugins
plugins/        everything that moves. One folder each, with its own page, views, engine and server part
  traffic/      30,000 made-up vehicles     world.js  road graph, fleet     engine.ts → engine.wasm   ┐ the same program,
                                            pack.js   all of it as numbers  engine.js                 ┘ bit for bit
                                            hours.js  how many at which hour
  sky/          the live aircraft           aircraft.js  cockpit.js  hud.js  card.js  find.js  engine.ts / engine.js  server.ts
  airport/      Chiang Mai airport          ground.js  lights.js  buildings.js  terminal.js  airport.json
  temples/      four scanned temples        models.js  temples.json  two models of each
  satellite/    the real ground             terrain.js  terrain.bin.gz  ground.jpg
  drone-zones/  where one may fly a drone   zones.js
  lanterns/     a small example             index.js, about a hundred lines, off at first
  sun/          sun and shade               sun.js  work.js (a worker)  engine.ts → engine.wasm, engine.js  nasa.json
  solar/        Sun, Moon, planets, stars   here.js  scene.js  engine.js, which opens sky.box, a calculator that is not open source
  rasi/         the signs                   ring.js  board.js  temple.js  engine.js, which starts hora.wasm, not open source either
  transit/      ดาวจร, private              next.js  places.js
tools/          the map files from open data, and the web server
docs/           the finished page, plain files
```

- **Plugins.** The map knows nothing of cars or aircraft. A plugin gets one object, `host`, and everything it adds goes through
  it, so it can be switched off without a trace, and one that breaks does not take the page along. A new one is a folder and one
  line in a list, without building anything: [PLUGINS.md](PLUGINS.md).
- **The road graph** has 41,032 nodes and 79,490 directed edges. Where the map ends, a divided road would be cut into a way
  out and a way in; `plugins/traffic/world.js` joins the two, so that traffic can come back.
- **One call moves everything.** `step(n, dt, turn, scale, maxPlans)` drives the first `n` vehicles, turns them, plans new
  trips for those that have arrived (A* by travel time, with a binary heap) and writes the 4×4 matrices three.js draws
  from. The page reads them straight out of the engine's memory.
- **The edge a vehicle is on is copied next to the vehicle.** A frame then reads straight down a few arrays, and goes to the
  big road tables only when a vehicle reaches its next edge.
- **Both engines are one program.** They use only `+ - * /`, `sqrt`, `floor` and comparisons on 64-bit floats, in the same
  order. There is no `sin`, `cos` or `hypot`, whose last digit differs from one maths library to the next.
- **The page draws only what is in the picture.** Vehicles that are near have a full shape, those far away are two or three
  boxes, and the buildings come in square by square, from the old city outwards.
- **One sees what is on its way.** Light runs through a pill over the map while something large comes, counted byte by byte (`web/loading.js`); plugins
  use it too, for their models and for long calculations.
- **Streets first.** The traffic starts as soon as `city.json` is in. `buildings.bin`, three quarters of the download, is
  fetched after it, and the houses appear when it arrives. Without that file the streets and the traffic still work.

- **The shadow of a whole city in ten milliseconds.** `plugins/sun/engine.ts`, 915 bytes of WebAssembly, walks over a map of heights with 13 million
  cells of 3 m, away from the Sun, and remembers for each line how high the shadow still stands. Each cell is looked at once, however long the
  shadows are. A year of sunlight on every cell takes some ten seconds, in a worker beside the page.

## The live sky

`bun run start` also answers `plugins/sky/sky.json`. The page asks for it, writes every report into the engine's memory, and the engine
(`plugins/sky/engine.js`, the same program in `plugins/sky/engine.ts`) flies each aircraft on until the next report, leans it into its turn and
writes its matrix. When a report disagrees with that, the difference melts away in a few seconds.

- **[adsb.lol](https://www.adsb.lol/)** is asked at most once in 15 seconds for all visitors together (more often while somebody sits
  in a cockpit and there are questions to spare), and not at all while nobody looks. Without a key it answers 500 questions a day;
  near that limit the server asks more slowly. `SKY_KEY=...` sets a key.
- **A second source.** `SKY_SECOND=adsb.fi` adds [adsb.fi](https://adsb.fi/); of each aircraft the newest report counts. Its terms allow
  personal, non-commercial use only, so it is off until you say so.
- **Where a flight goes** is looked up by the server (`plugins/sky/routes.ts`) and shown only when the aircraft is where that route would
  have it. The photo is asked for by the visitor's browser (`plugins/sky/photo.js`).
- **The cockpit** (`plugins/sky/cockpit.glb`) is a flight deck of no real maker, made for this page in Blender. The camera hangs on the matrix the engine wrote for that
  aircraft. How far it leans is worked out from its turn and speed; the position of the throttles is only for show.
- **The head-up display** (`plugins/sky/hud.js`) is drawn in every frame. Its numbers are what the aircraft sends about itself: speeds,
  Mach, height, selected height, pressure setting, wind, temperature, squawk. What an aircraft does not send is left out.
- **Your own receiver:** an RTL-SDR stick, a 1090 MHz antenna and [readsb](https://github.com/wiedehopf/readsb) or tar1090.
  `SKY_URL=http://receiver.local/tar1090/data/aircraft.json bun run start` then shows what your own antenna hears.

## Check it

```sh
bun run check      # the plugins, the aircraft, the search, the ground, the temples, the drone zones, the solar system, then engine.js against engine.wasm
bun run mutants    # does the check notice a wrong engine?
bun tests/layout.mjs   # needs Google Chrome: every page and state on 14 screens. Is anything cut, on something else, or with a scroll bar it should not have?
bun run bench      # how long one frame takes in each engine (several minutes)
```

`check` gives both engines the same world, the same seed and the same calls, and compares the numbers they hold, byte for
byte: positions, headings, routes, matrices and the state of the random generator. It uses the real map, the real map broken
on purpose (both compared every 20 frames), and 180 small made-up maps with dead ends, loops, equal costs and empty lists
(compared after every call). The last run compared 71.6 million numbers and found no difference.

`mutants` changes one rule of `engine.js` at a time and runs the check on it. All 20 changes that can make a difference are
noticed. Six more entries are expected to pass, and the file says why for each: the unchanged engine as a control, and five
changes that no run can notice.

If you change a rule, change it in `plugins/traffic/engine.js` and in `plugins/traffic/engine.ts`, build, and run both.

## How fast it is

The engine's time for one frame with 30,000 vehicles on the road, on an Apple M5 Max (the median of 900 frames, the lower
of two runs):

| | JavaScript | WebAssembly |
|---|---|---|
| Bun 1.4.5 (JavaScriptCore, the engine of Safari) | 1.15 ms | 0.70 ms |
| Node 26.0.0 (V8, the engine of Chrome) | 2.48 ms | 0.97 ms |

The machine was busy with other work, so read these as a rough guide and run `bun run bench` on a quiet one for better
numbers. A frame at 60 frames a second lasts 16.7 ms.

On the page, with all 30,000 vehicles on the road at 1440 × 900 in a Chromium browser on the same machine, the map ran at 60
frames a second, the limit of the screen: with either engine on WebGL, and with WebAssembly on WebGPU. No real phone has been
measured yet; on a small screen the page starts with 2,000 vehicles.

## Build the map again

The two data files are in the repository, so this is needed only for newer data or for another place. It takes
[uv](https://docs.astral.sh/uv/) and downloads of about 450 MB into `raw/`, which git ignores.

```sh
mkdir -p raw
curl -L -o raw/thailand-latest.osm.pbf https://download.geofabrik.de/asia/thailand/thailand-latest.osm.pbf
uv run --no-project --with osmium python -I tools/cut-osm.py raw/thailand-latest.osm.pbf 18.750 98.936 18.850 99.037 raw/
uvx overturemaps download --bbox=98.936,18.750,99.037,18.850 -f geojson --type=building -o raw/overture.geojson
uv run --no-project --with rasterio --with numpy python -I tools/heights.py 18.750 98.936 18.850 99.037 raw/
uv run --no-project --with shapely python -I tools/make-city.py raw/ web/city.json 18.750 98.936 18.850 99.037
uv run --no-project --with shapely --with numpy --with rasterio python -I tools/make-buildings.py raw/ web/buildings.bin 18.750 98.936 18.850 99.037
bun run build
```

The four numbers are south, west, north and east (Overture wants west, south, east, north). For another place, change them,
the origin `LAT, LON` in `make-city.py` and `make-buildings.py`, the tile list in `heights.py`, and `OLD_CITY_M` in
`plugins/traffic/world.js`.

The other data have a script of their own in `tools/`, which says where they come from: `make-region.py` (borders, rivers, towns),
`make-sun.py` (the sunlight), `make-airport.py`, `make-satellite.py` and `make-terrain.py` (the picture and the mountains), `make-stars.py`,
`make-temples.py` (the scans; one has to download them oneself, with an account at Sketchfab).

## Licences

- **Code:** MIT, see [LICENSE](LICENSE). Two files are not open source: `plugins/solar/sky.box`, the calculator of the solar system, and `plugins/rasi/hora.wasm`, that of the signs.
- **The temples:** `plugins/temples/*.glb`, Creative Commons Attribution 4.0, made from scans by VR Siam and SphereView360 Thailand. Not MIT: keep their names, the links and the licence.
- **The ground:** Copernicus elevation model and Sentinel-2, free with credit.
- **Sunlight:** NASA POWER, free with credit.
- **Map data** (`city.json` and `buildings.bin`): Open Database License 1.0. © OpenStreetMap contributors, Overture Maps
  Foundation, Google Open Buildings. Keep the credit when you use the data, the page or a picture of it.
- **Libraries and font:** three.js (MIT), Lucide (ISC), IBM Plex Sans Thai (SIL Open Font License).

[NOTICE.md](NOTICE.md) has the details.

## Sister project

[Roads to PhoneBooth](https://github.com/PhoneBooth-project/roads-to-phonebooth) is a walk through old-town Bangkok, from
Nang Loeng to Hua Lamphong, on the same kind of map ([open it](https://phonebooth-project.github.io/roads-to-phonebooth/)).
Its WebAssembly engine is written in C, and its vehicles keep their distance and obey the traffic lights.
