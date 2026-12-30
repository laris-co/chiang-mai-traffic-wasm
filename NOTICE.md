# Notice

The code in this repository is under the MIT licence (see `LICENSE`). The map data and the libraries have licences of
their own, listed here.

## Map data: Open Database License 1.0

`web/city.json` and `web/buildings.bin`, and their copies in `docs/`, are databases derived from the sources below. They
are made available under the Open Database License (ODbL) 1.0: https://opendatacommons.org/licenses/odbl/1-0/

If you pass these files on, changed or not, keep this notice and the same licence. If you show a map or a picture made
from them, credit the sources, for example:

    © OpenStreetMap contributors, Overture Maps Foundation, Google Open Buildings

| What | Source | Licence of the source |
|---|---|---|
| Roads and their names, one-way streets, water, parks, trees, city gates, temple grounds | OpenStreetMap, from the Geofabrik extract of Thailand of 23 December 2026 | © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright |
| Building outlines | Overture Maps Foundation, buildings theme, release 2026-12-16.0 | ODbL 1.0, https://docs.overturemaps.org/attribution/ |
| Building heights | Google Open Buildings 2.5D Temporal, year 2023 | CC BY 4.0 or ODbL 1.0, as the user prefers; used here under ODbL 1.0, https://sites.research.google/gr/open-buildings/temporal/ |

The 117,289 outlines used from Overture Maps come from three places: Google Open Buildings (64,234, CC BY 4.0),
OpenStreetMap (30,861, © OpenStreetMap contributors, ODbL) and Global ML Building Footprints by Microsoft (22,194, ODbL).

What was changed: everything was cut to one rectangle, turned into metres and simplified a little; outlines under 20 m² or
with a confidence below 0.7 were left out; the heights were read from Google's raster under each outline. The scripts in
`tools/` are the full description of it.

The papers behind the two Google sets:

- W. Sirko et al., Continental-scale building detection from high resolution satellite imagery, arXiv:2107.12283, 2021
- W. Sirko et al., High-Resolution Building and Road Detection from Sentinel-2, arXiv:2310.11622, 2023

None of these organisations made, checked or endorses this project.

## The map of the region: Open Database License 1.0

`plugins/sky/region.json` (borders, coast, rivers, lakes, roads, towns, airports, mountains within 470 km) is a database derived
from OpenStreetMap, © OpenStreetMap contributors, ODbL 1.0, state of 27 December 2026. The list of airports, their codes and
which have scheduled flights come from OurAirports (public domain); names and heights were compared with Wikidata (CC0).
`tools/make-region.py` is the full description of it.

## The airport

`plugins/airport/airport.json` is a database derived from OpenStreetMap, © OpenStreetMap contributors, ODbL 1.0 (taxiways, aprons, building
outlines, state of 27 December 2026), with building heights from Google Open Buildings 2.5D Temporal and Overture Maps. The runway, its
thresholds, the stands, widths, lights and radio aids are facts from the AIP of Thailand, VTCC AD 2, 24 December 2026. **Not for
navigation.** What the buildings look like was modelled after photographs; heights of the terminal were measured in "Chiang Mai International
Airport 2025.jpg", Wikimedia Commons, CC BY-SA 4.0. No picture is in this repository.

## The temples: CC BY 4.0

The models in `plugins/temples/`, all files that end in `.glb`, and their copies in `docs/`, were made from four scans on Sketchfab. Each of them is under the
[Creative Commons Attribution 4.0 International licence](https://creativecommons.org/licenses/by/4.0/). **These files are not under the MIT licence.**

| Temple | Title of the scan | Author | Source |
|---|---|---|---|
| Viharn Lai Kham, Wat Phra Singh | วิหารลายคำ วัดพระสิงห์วรมหาวิหาร | VR Siam | https://sketchfab.com/3d-models/5200de0c33dd44ccaa211c143e13c054 |
| The great chedi, Wat Chedi Luang | วัดเจดีย์หลวงวรวิหาร | SphereView360 Thailand | https://sketchfab.com/3d-models/6b597957a11842bebfe8ef7239689b7f |
| The elephant chedi, Wat Chiang Man | เจดีย์ช้างค้ำ วัดเชียงมั่น จังหวัดเชียงใหม่ | VR Siam | https://sketchfab.com/3d-models/e89e25a77d4547d4a66a6c0ac2b52325 |
| Wat Phra That Doi Suthep | Sutep Temple ,Chiangmai Thailand | SphereView360 Thailand | https://sketchfab.com/3d-models/sutep-temple-chiangmai-thailand-67909b569d7f4c3e8efbb34744b8f3aa |

What was changed: every scan has far fewer triangles and a smaller picture, the ground around it was cut away, and it was given its size, turned to the north and put in
its place on the map. There are two versions of each, one for a look from close by and one from afar. `tools/make-temples.py` is the full description of it. If you pass
these files on, changed or not, keep the title, the author, the link to the source and the link to the licence, and say what was changed. Neither author made, checked or
endorses this project.

How large each temple is, where it stands and which way it faces was measured on aerial pictures (only looked at, none is in this repository), in OpenStreetMap, and in
figure 9 of "Rajakudakan Wat Chotikaram: From Ruins to The Reconstruction of The Grand Stupa", Suvannabhumi 13(2), 2021, https://doi.org/10.22801/svn.2021.13.2.167.

## The ground: Copernicus

`plugins/satellite/terrain.bin.gz` (heights) and the light and shade in the pictures: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014
and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. The
organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus
WorldDEM-30.

`plugins/satellite/ground.jpg`, `ground-small.jpg` and `near.jpg`: contains modified Copernicus Sentinel data 2026.

Both may be used, changed and passed on by anybody, also for money: the heights under the
[licence for Copernicus DEM GLO-30](https://docs.sentinel-hub.com/api/latest/static/files/data/dem/resources/license/License-COPDEM-30.pdf), the pictures
under the [legal notice on Copernicus Sentinel data](https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice). If you pass these files
on, changed or not, you are bound by the same: keep both notices and the sentence on liability, and do not give the impression that the
European Union, ESA, DLR or Airbus endorses what you make. None of them made, checked or endorses this project.

## Sunlight: NASA

`plugins/sun/nasa.json` was obtained from the National Aeronautics and Space Administration (NASA) Langley Research Center's Prediction Of Worldwide
Energy Resources (POWER) project funded through the NASA Earth Science Division. The data was obtained from the POWER Project's Hourly 2.10.6 version on
2026/12/27. It holds the means of its hours from 2016 to 2025; `tools/make-sun.py` is the full description. NASA does not endorse this project.

## The signs of the zodiac

`plugins/rasi/hora.wasm` is a compiled program, © 2026 Laris Labs. All rights reserved. **It is not under the MIT licence and its source is not
public.** It may be run as a part of this project and passed on unchanged together with it; it may not be taken apart to rebuild the source. The page
starts it only when its checksum is right and it asks for nothing but two functions of the calculator of the solar system, so it can calculate and
nothing else. The other files of `plugins/rasi/` are under the MIT licence, like the rest of this project.

It works out the signs in Lahiri, by the official Indian definition (23°15′00.658″ on 21 March 1956), and the mean node of the Moon after J. Meeus,
Astronomical Algorithms. `tests/rasi.mjs` compares it with answers of Swiss Ephemeris 2.10.03 (Astrodienst); nothing of Swiss Ephemeris itself is in
this project.

The places of the provinces in `plugins/transit/places.js` come from Wikidata (CC0).

## The solar system

`plugins/solar/sky.box` is a compiled program, © 2026 Laris Labs. All rights reserved. **It is not under the MIT licence and its source is not
public.** It may be run as a part of this project and passed on unchanged together with it; it may not be taken apart to rebuild the source.
It is locked so that nobody takes it for something to edit; what opens it lies beside it, so the lock keeps no secret. The page starts it only
when its checksum is right and it asks for nothing from outside, so it can calculate and nothing else. `tests/solar.mjs` compares it with
NASA/JPL Horizons.

It works with VSOP87 (P. Bretagnon, G. Francou, Astronomy and Astrophysics 202, 309, 1988) and ELP 2000-82B (M. Chapront-Touzé, J. Chapront,
Astronomy and Astrophysics 124, 50, 1983, and 190, 342, 1988), as offered by IMCCE, Paris Observatory.

The stars in `plugins/solar/stars.bin` and the Thai names of the constellations in `plugins/solar/names.json` come from Wikidata (CC0). The lines of the
constellations and the places of their names come from [d3-celestial](https://github.com/ofrohn/d3-celestial), under the BSD 3-Clause licence:

    Copyright (c) 2015, Olaf Frohn
    All rights reserved.

    Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

    1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

    2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the
       documentation and/or other materials provided with the distribution.

    3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this
       software without specific prior written permission.

    THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED
    TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR
    CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
    PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
    LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
    SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

## Routes and photos of the aircraft

Origin and destination come from the standing data of Virtual Radar Server
(https://github.com/vradarserver/standing-data), CC0 1.0. The server of the page asks for them; nothing is stored here.
The photos come from Wikimedia Commons, straight to the visitor's browser. Each has a licence of its own, shown with it
together with the photographer.

## Live aircraft: Open Database License 1.0

When the server gives `sky.json`, its aircraft come from adsb.lol (https://www.adsb.lol/), ODbL 1.0, and, when whoever runs the server
switches it on, from adsb.fi (https://adsb.fi/), for personal, non-commercial use only. Nothing of it is stored in
this repository.

## Cockpit

`plugins/sky/cockpit.glb` was made for this project and is under the MIT licence like the code. It shows no real aircraft type.

## Names and logos

The names and logos in `web/partners/` belong to Laris Labs, Cat Lab, AR-RA 01 and Phone Booth. The MIT licence does not cover them.

## Libraries and font

| What | Licence |
|---|---|
| three.js 0.188.0 | MIT, © 2010-2026 three.js authors |
| Lucide 1.96.0 (icons) | ISC, © 2026 Lucide Icons and Contributors; some icons MIT, © 2013-present Cole Bemis |
| IBM Plex Sans Thai (font), through Fontsource 5.3.1 | SIL Open Font License 1.1, © 2019 IBM Corp. |
| AssemblyScript 0.28.21 (compiles `plugins/*/engine.ts`; not shipped with the page) | Apache 2.0 |

The full licence texts of what the page ships are in `docs/licenses.txt`, which `build.sh` writes.
