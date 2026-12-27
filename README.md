# Chiang Mai traffic in WebAssembly

Up to 30,000 made-up vehicles find their own way through the real streets of Chiang Mai, Thailand, in your browser. The
traffic engine is a WebAssembly file of 8 kB that imports nothing. It has a twin in plain JavaScript that gives the same
result, bit for bit.

**Demo: https://laris-co.github.io/chiang-mai-traffic-wasm/** (the page is in Thai)

![The old city of Chiang Mai in 3D with made-up traffic on its streets](web/og.jpg)

## What you can do on the page

- Turn, tilt and zoom the city, with a mouse or with fingers.
- Tap any vehicle to follow it: with a satellite and its beam, an airliner, a fighter jet or a drone. Its route is drawn in blue.
- Press "มุมโดรน" for the view from a drone: low behind the vehicle, turning with it. Drag and zoom work there too.
- Press "ท้องฟ้า" for the **live sky**: the real aircraft around Chiang Mai right now, on a radar screen in 3D. Tap one for
  its card: airline, type, height, speed, wind. From there let the map follow it, fly beside it, or sit in its cockpit, with the
  flight's real speed, height and direction on the screens. Esc goes one step back.
  This needs a server that knows the sky, see [The live sky](#the-live-sky); a plain copy of `docs/` does not show the button.
- Press **⌘K** (Ctrl K) to find a flight: call sign or flight number, airline, type or registration, in Thai or English, even with
  the wrong keyboard layout on. Enter shows it, Shift Enter sits down in its cockpit.
- Choose 2,000, 10,000 or 30,000 vehicles, and let time run 1, 3 or 8 times as fast.
- Press the fps button for the details: frames a second, the time of the script and of the engine in one frame, a switch
  between WASM and JS, and one between WebGL and WebGPU where the browser has it.

The same choices work in the address:

| Address | What it does |
|---|---|
| `#sky` | opens that page |
| `?plugins=sky` | only these plugins, for this visit |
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
| **Looked up** | Origin and destination, by the call sign, in the standing data of Virtual Radar Server, a list kept by volunteers that can be out of date; the photo, by the registration, on Wikimedia Commons. |
| **Estimated** | The heights of the buildings. Most (107,838) are read from Google's Open Buildings 2.5D Temporal set, which estimates them from satellite pictures of 2023; 1,210 come with the outline or its number of floors; 8,241 have none and are drawn 4.5 m high. |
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
  sky/          the live aircraft           aircraft.js  cockpit.js  hud.js  card.js  find.js  engine.ts / engine.js  server.ts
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
- **Streets first.** The traffic starts as soon as `city.json` is in. `buildings.bin`, three quarters of the download, is
  fetched after it, and the houses appear when it arrives. Without that file the streets and the traffic still work.

## The live sky

`bun run start` also answers `plugins/sky/sky.json`. The page asks for it, writes every report into the engine's memory, and the engine
(`plugins/sky/engine.js`, the same program in `plugins/sky/engine.ts`) flies each aircraft on until the next report, leans it into its turn and
writes its matrix. When a report disagrees with that, the difference melts away in a few seconds.

- **[adsb.lol](https://www.adsb.lol/)** is asked at most once in 15 seconds for all visitors together (5 while somebody sits in a
  cockpit and there are questions to spare), and not at all while nobody
  looks. Without a key it answers 500 questions a day; near that limit the server asks more slowly. `SKY_KEY=...` sets a key.
- **The cockpit** (`plugins/sky/cockpit.glb`) is a flight deck of no real maker, made for this page in Blender. The camera hangs on the matrix the engine wrote for that
  aircraft. How far it leans is worked out from its turn and speed; the position of the throttles is only for show.
- **The head-up display** (`plugins/sky/hud.js`) is drawn in every frame. Its numbers are what the aircraft sends about itself: speeds,
  Mach, height, selected height, pressure setting, wind, temperature, squawk. What an aircraft does not send is left out.
- **Your own receiver:** an RTL-SDR stick, a 1090 MHz antenna and [readsb](https://github.com/wiedehopf/readsb) or tar1090.
  `SKY_URL=http://receiver.local/tar1090/data/aircraft.json bun run start` then shows what your own antenna hears.

## Check it

```sh
bun run check      # the one-way arrows, the plugins, the aircraft, the search, then engine.js against engine.wasm
bun run mutants    # does the check notice a wrong engine?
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

## Licences

- **Code:** MIT, see [LICENSE](LICENSE).
- **Map data** (`city.json` and `buildings.bin`): Open Database License 1.0. © OpenStreetMap contributors, Overture Maps
  Foundation, Google Open Buildings. Keep the credit when you use the data, the page or a picture of it.
- **Libraries and font:** three.js (MIT), Lucide (ISC), IBM Plex Sans Thai (SIL Open Font License).

[NOTICE.md](NOTICE.md) has the details.

## Sister project

[Roads to PhoneBooth](https://github.com/PhoneBooth-project/roads-to-phonebooth) is a walk through old-town Bangkok, from
Nang Loeng to Hua Lamphong, on the same kind of map ([open it](https://phonebooth-project.github.io/roads-to-phonebooth/)).
Its WebAssembly engine is written in C, and its vehicles keep their distance and obey the traffic lights.
