"""Scans of temples, made small enough for the page: plugins/temples/<id>.glb for the view from near and <id>-far.glb for the city around it.

  temples() { uv run --no-project --python 3.13 --with open3d==0.20.0 --with xatlas==0.0.11 --with numpy==2.5.5 --with pillow==13.0.0 python -I tools/make-temples.py "$@"; }
  temples look raw/temples/<uid>.glb   what is in a scan (the .glb of Sketchfab, or its .zip with scene.gltf), and pictures of it with a grid
  temples look <id> ...                the same for a temple of temples.json, upright and with its cuts drawn in; then as it will stand on the map
  temples make <id> ...                the two files for the page, what got lost on the way, and their sizes in temples.json. No id: every scan that is there

Pictures are written to raw/temples/look/ (git ignores raw/). A scan of four million triangles takes one and a half to two and a half minutes on an
Apple M5 Max and 5 GB of memory, all four temples five to six minutes. The same scan and the same fields give the same files.

A new scan: look at the file. Does it stand straight and level? If not, put the "up" that look proposes into "make", and look <id>. Then read off its pictures where the
middle of the base is ("origin"), which way the front looks ("faces"), how long a known side is ("units"), and what does not belong to the temple ("leave", "cut"). look <id>
shows all of that on the scan, and the result over the outlines of the map. Then make.

"make" in plugins/temples/temples.json. What is true:
  uid     the name of the scan in raw/temples/, without .glb or .zip
  front   the bearing to which its front looks: 0 is north, 90 east
  measure, metres   a side one can find in the scan, in words, and how long it really is
What is read off the pictures <id>-file-*.png, in the units of the file:
  up      what points up in the file: "y" (default), "z", "-x" ..., or a direction [x, y, z]. The scan is tipped about the middle of its box
  faces   the bearing to which the front looks in the picture from above, where 0 is up and 90 right
  units   how long that side is in the file
  origin  [x, y, z]: this place comes to stand at "at"; y is the ground. Default: the middle of the box, at "below" or at its lowest point
  leave   materials that are left out, by name or number: ["Plane"]
  cut     { "below": y, "above": y, "keep": [[x, z], ...], "drop": [{ "outline": [[x, z], ...], "above": y, "below": y }, ...] }
          Only what stands inside the outline "keep" stays; a number instead of an outline is a circle round the origin. Of a "drop" goes what is in its outline and between its
          heights; each may be missing. On the city map nothing hides what lies under the ground, so there everything under the origin is cut off as well
And what is a matter of taste, in metres:
  loose   smaller pieces that hang in the air go (2). One that is less than 25 cm from the temple, and larger than that itself, stays: tips of spires often are loose
  close   holes with a shorter rim than this are closed (4)
  skirt   the outer rim is drawn down by so much, or "ground": down to the ground (nothing)
  light   1; more makes the colours lighter
  sky     true: thin parts that got the blue of the sky behind them take the colour beside it
  near, far   { "triangles": 30000, "pixels": 2048, "quality": 75 } and { 2500, 512, 80 }; at most 60000 and 2048, 2500 and 512
"turn" (degrees, clockwise) and "scale" (metres in one unit) can be given instead of front with faces, and of metres with units. make stops when neither is there.
From the rest of an entry it reads id, at, on, hide (outlines to compare with) and credit, which goes into the files too. It writes near and far, and high (to the highest point, which can be a tree) only when there is none yet.

How it works
- The triangles are joined to one skin, cut, and thinned out: the two ends of an edge become one point again and again, always where that changes the shape
  least (quadric error metrics). Finials and spires would be the first to go. So an error counts more where little surface lies around a place, and
  there no collapse may pinch the body off.
- Then the points of the small body are moved until its triangles run through the middle of the old surface (least squares).
- The picture of a scan is cut into thousands of scraps, and joining edges tears it. So the small body gets a new, tidier one (xatlas), and every pixel of it
  is painted anew: 16 rays or more go out from just above the small surface and bring back the colour of the old one. No light is added. Colours are
  averaged as light, not as numbers, and the space between the scraps is filled, so that nothing shines in when the page draws the picture smaller.
- The files need nothing but GLTFLoader: numbers of 16 and 8 bits (KHR_mesh_quantization) and a WebP picture. The size of the body is in the matrix of its
  node, so use the scene as it comes, or apply that matrix. Meshopt would make them a quarter smaller, but the page would have to carry a decoder.
- At the end the tool reads its own files again and compares them with the scan: distances both ways, outlines from 17 sides, colours."""
import argparse, base64, io, json, math, os, re, struct, sys, time, urllib.parse, zipfile
from concurrent.futures import ThreadPoolExecutor
from types import SimpleNamespace as Thing
import numpy as np
import open3d as o3d
import xatlas
from PIL import Image, ImageDraw, ImageFont

Image.MAX_IMAGE_PIXELS = 16384 * 16384 + 1
LAT, LON = 18.7883, 98.9859   # the middle of the old city; the same numbers as in make-city.py
MOST = {"near": Thing(triangles=60000, pixels=2048), "far": Thing(triangles=2500, pixels=512)}
USUAL = {"near": {"triangles": 30000, "pixels": 2048, "quality": 75}, "far": {"triangles": 2500, "pixels": 512, "quality": 80}}
ALL = 7_000_000     # bytes, for all temples together
GAP = 0.25          # metres: a loose piece as near as this to the temple belongs to it, unless it is smaller than that itself
FINE = 400_000      # triangles of the body in between: from it on the work is quick, and hardly anything is lost yet (a millimetre at most, on the average)
CREASE = 60         # degrees: flatter edges are drawn smooth, steeper ones sharp
t0 = time.time(); say = lambda text: print(f"{time.time() - t0:5.0f} s  {text}", flush=True)
stop = lambda why: sys.exit("make-temples.py: " + why)
unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-30)
tensor = lambda a, t="f4": o3d.core.Tensor(np.ascontiguousarray(a, t))
pool = ThreadPoolExecutor(os.cpu_count())
def parts(n, fn, size=1 << 18): list(pool.map(lambda a: fn(a, min(n, a + size)), range(0, n, size)))   # fn(from, to) for all of 0 to n, on all cores
def sums(k, v, n): return np.stack([np.bincount(k, c, n) for c in v.T], 1)   # adds up the rows of v that have the same number k


# ---------- the scan: glTF, read here, because a scan is anything but usual and four million triangles have to go through quickly
FORM = {5120: "i1", 5121: "u1", 5122: "<i2", 5123: "<u2", 5125: "<u4", 5126: "<f4"}; WIDE = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}
CANNOT = {"KHR_draco_mesh_compression", "EXT_meshopt_compression", "KHR_meshopt_compression", "KHR_texture_basisu"}
def opened(path):   # its JSON, and a function that fetches the bytes behind an address in it. Nothing of a .zip is unpacked onto the disk
    data = open(path, "rb").read(); chunk = None
    if data[:2] == b"PK":
        z = zipfile.ZipFile(io.BytesIO(data)); names = [n for n in z.namelist() if n.lower().endswith((".gltf", ".glb"))]
        if not names: stop(f"{path} holds no .gltf and no .glb")
        main = min(names, key=lambda n: (n.count("/"), len(n))); data = z.read(main); files = lambda name: z.read(os.path.normpath(os.path.join(os.path.dirname(main), name)))
    else:
        home = os.path.realpath(os.path.dirname(path) or ".") + os.sep
        def files(name): f = os.path.realpath(home + name); return open(f, "rb").read() if f.startswith(home) else stop("the scan asks for a file elsewhere: " + name)
    if data[:4] == b"glTF":
        at = 12
        while at + 8 <= len(data):
            n, kind = struct.unpack_from("<I4s", data, at); body = memoryview(data)[at + 8:at + 8 + n]; at += 8 + n + (-n % 4)
            if kind == b"JSON": js = json.loads(bytes(body))
            elif kind == b"BIN\0": chunk = body
    else: js = json.loads(data)
    if not js["asset"]["version"].startswith("2"): stop(f"{path} is glTF {js['asset']['version']}, not 2")
    def fetch(uri):
        if uri is None: return chunk
        if uri.startswith("data:"): return base64.b64decode(uri.split(",", 1)[1])
        return stop("the scan wants something from the network: " + uri[:80]) if "://" in uri else files(urllib.parse.unquote(uri))
    return js, fetch

def read(path):
    try: return scan(path)
    except (ValueError, TypeError, KeyError, IndexError, OSError, struct.error, zipfile.BadZipFile) as e: stop(f"{path} is no scan that can be read: {type(e).__name__}, {e}")
def scan(path):
    """The whole scan as one body: p points (moved as the file says, doubled ones joined), f triangles; for each corner of a triangle uv, its place in the picture, and
    tint, a colour of its own (or None); mat, the material of each triangle; mats { name, colour (as light), pic, ... }; pics, the pictures as bytes; told, what to say about it."""
    js, fetch = opened(path); no = CANNOT & set(js.get("extensionsUsed", [])); held, mats, got, count = {}, [], [], 0
    if no: stop(f"{path} is packed with {', '.join(no)}; take the plain glTF or GLB")
    def view(i):
        v = js["bufferViews"][i]; b = v["buffer"]
        if b not in held: held[b] = fetch(js["buffers"][b].get("uri"))
        return held[b], v.get("byteOffset", 0), v.get("byteStride"), v["byteLength"]
    def numbers(i):
        a = js["accessors"][i]; t, k, n = np.dtype(FORM[a["componentType"]]), WIDE[a["type"]], a["count"]
        def at(v, more, n, k, t): buf, start, stride, _ = view(v); return np.ndarray((n, k), t, buf, start + more, (stride or t.itemsize * k, t.itemsize))   # numpy refuses what lies outside of the file
        r = at(a["bufferView"], a.get("byteOffset", 0), n, k, t).copy() if "bufferView" in a else np.zeros((n, k), t)
        if "sparse" in a: s = a["sparse"]; i, v = s["indices"], s["values"]; r[at(i["bufferView"], i.get("byteOffset", 0), s["count"], 1, np.dtype(FORM[i["componentType"]]))[:, 0]] = at(v["bufferView"], v.get("byteOffset", 0), s["count"], k, t)
        return np.maximum(r / np.float32(np.iinfo(t).max), -1) if a.get("normalized") else r
    for i, m in enumerate(js.get("materials", []) + [{"name": "(none)"}]):   # only what one sees of a material: its colour and its picture. The older kind (specular, glossiness) says it elsewhere, and some scans glow on a black body
        pbr, ext, glow = m.get("pbrMetallicRoughness", {}), m.get("extensions", {}), m.get("emissiveFactor", [0, 0, 0]); old = ext.get("KHR_materials_pbrSpecularGlossiness"); c, pic = (old.get("diffuseFactor"), old.get("diffuseTexture")) if old else (pbr.get("baseColorFactor"), pbr.get("baseColorTexture")); c = (c or [1, 1, 1])[:3]
        if m.get("emissiveTexture") and max(glow) > 0 and (not pic or max(c) < .02): c, pic = glow, m["emissiveTexture"]
        t = Thing(name=m.get("name", f"material {i}"), colour=np.float32(c), pic=None, set=0, turn=None, wrap=(10497, 10497), clear=m.get("alphaMode", "OPAQUE") != "OPAQUE"); mats.append(t)
        if pic:
            x = js["textures"][pic["index"]]; e = x.get("extensions", {}); s = js["samplers"][x["sampler"]] if "sampler" in x else {}; t.turn = pic.get("extensions", {}).get("KHR_texture_transform"); t.set = (t.turn or {}).get("texCoord", pic.get("texCoord", 0))
            t.pic = next((e[k]["source"] for k in ("EXT_texture_webp", "EXT_texture_avif") if k in e), x.get("source")); t.wrap = (s.get("wrapS", 10497), s.get("wrapT", 10497))
    def shape(q, M):   # one piece: triangles, or a strip or a fan of them
        nonlocal count; a, mode = q["attributes"], q.get("mode", 4)
        if mode < 4 or "POSITION" not in a: return   # points and lines
        p = numbers(a["POSITION"]).astype("f8") @ M[:3, :3].T + M[:3, 3]; f = numbers(q["indices"])[:, 0].astype("i8") if "indices" in q else np.arange(len(p)); k = np.arange(max(0, len(f) - 2))
        f = f[:len(f) // 3 * 3].reshape(-1, 3) if mode == 4 else np.stack([f[k + k % 2], f[k + 1 - k % 2], f[k + 2]], 1) if mode == 5 else np.stack([f[k * 0], f[k + 1], f[k + 2]], 1)
        if len(f) and f.max() >= len(p): stop("a triangle asks for a point that is not there")
        if np.linalg.det(M[:3, :3]) < 0: f = f[:, ::-1]
        m = q.get("material", len(mats) - 1); t = mats[m]; key = f"TEXCOORD_{t.set}"; uv = numbers(a[key])[:, :2].astype("f4") if t.pic is not None and key in a else np.zeros((len(p), 2), "f4")
        if t.turn: s, r, o = t.turn.get("scale", [1, 1]), t.turn.get("rotation", 0), t.turn.get("offset", [0, 0]); uv = uv * np.float32(s) @ np.float32([[math.cos(r), -math.sin(r)], [math.sin(r), math.cos(r)]]) + np.float32(o)
        got.append((p, f + count, np.nan_to_num(uv)[f], numbers(a["COLOR_0"])[:, :3].astype("f4")[f] if "COLOR_0" in a else None, np.full(len(f), m, "u2"))); count += len(p)
    def walk(i, M, above=()):
        if i in above: stop("the nodes of the scan go round in a circle")
        n = js["nodes"][i]; L = np.eye(4); x, y, z, w = n.get("rotation", [0, 0, 0, 1])
        if "matrix" in n: L = np.array(n["matrix"], "f8").reshape(4, 4).T
        else: L[:3, :3] = np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]]) * np.array(n.get("scale", [1, 1, 1])); L[:3, 3] = n.get("translation", [0, 0, 0])
        for q in js["meshes"][n["mesh"]]["primitives"] if "mesh" in n else []: shape(q, M @ L)
        for c in n.get("children", []): walk(c, M @ L, (*above, i))
    for i in js["scenes"][js.get("scene", 0)]["nodes"]: walk(i, np.eye(4))
    if not got: stop(f"{path} has no triangles")
    p, f, uv, mat = (np.concatenate([g[i] for g in got]) for i in (0, 1, 2, 4)); tint = np.concatenate([np.ones((len(g[1]), 3, 3), "f4") if g[3] is None else g[3] for g in got]) if any(g[3] is not None for g in got) else None
    def picture(i):
        im = js["images"][i]
        if "bufferView" in im: b, start, _, size = view(im["bufferView"]); b = bytes(memoryview(b)[start:start + size])
        else: b = fetch(im["uri"])
        k = Image.open(io.BytesIO(b)); return i, np.asarray(k.convert("RGB")), f"{k.width} x {k.height} {k.format}, {len(b) / 1e6:.1f} MB"
    seen = list(pool.map(picture, sorted({mats[i].pic for i in np.unique(mat)} - {None}))); p = np.where(np.isfinite(p), p, 0); size = np.linalg.norm(np.ptp(p, axis=0)); f0, p0, joint = f, p, 0
    for joint in (0, 1e-7, 1e-6, 1e-5):   # points that are doubled along the seams of the pictures become one again. Where they are not quite the same, a little further apart ones, too
        f, p = joined(f0, p0, joint * size); g = whole(f)
        if rim(f[g], len(p)).mean() < .1: break
    e = js["asset"].get("extras", {}); told = Thing(points=count, triangles=len(g), empty=int((~g).sum()), pieces=len(got), joint=joint * size, pictures={i: k for i, _, k in seen}, by=js["asset"].get("generator", ""), title=" · ".join(str(e[k]) for k in ("title", "author", "license") if k in e), uses=js.get("extensionsUsed", []))
    return Thing(p=p, f=f[g], uv=uv[g], tint=None if tint is None else tint[g], mat=mat[g], mats=mats, pics={i: a for i, a, _ in seen}, told=told)
def joined(f, p, eps):   # points at the same place, or in the same cell of a grid (three grids, one after the other: what lies across a line of one lies together in the next)
    for more in (0, 1 / 3, 2 / 3) if eps else (0,): k = np.ascontiguousarray((np.floor((p - p.min(0)) / eps + more) if eps else p) + 0.0).view(np.dtype((np.void, 24)))[:, 0]; _, first, back = np.unique(k, return_index=True, return_inverse=True); f, p = back.reshape(-1).astype("i4")[f], p[first]
    return f, p
def whole(f): return (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 2] != f[:, 0])
def edges(f): return np.concatenate([f[:, (0, 1)], f[:, (1, 2)], f[:, (2, 0)]]).astype("i8")
def rim(f, n):   # for each edge of each triangle, in the order of edges(): is there nothing on its other side?
    e = edges(f); _, back, many = np.unique(e.min(1) * n + e.max(1), return_inverse=True, return_counts=True); return many[back.reshape(-1)] == 1
def tidy(m):   # points that no triangle uses go
    use = np.zeros(len(m.p), bool); use[m.f] = True; m.f = (np.cumsum(use) - 1).astype("i4")[m.f]; m.p = m.p[use]; return m
def only(m, k): return tidy(Thing(**{**vars(m), "f": m.f[k], "uv": m.uv[k], "tint": None if m.tint is None else m.tint[k], "mat": m.mat[k]}))


# ---------- rays: Embree, through Open3D, tells in no time what a ray hits and which place of a surface is the nearest
class Body:
    def __init__(s, p, f): s.mid = (p.min(0) + p.max(0)) / 2; s.p, s.f = (p - s.mid).astype("f4"), f; s.scene = o3d.t.geometry.RaycastingScene(); s.scene.add_triangles(tensor(s.p), tensor(f, "u4"))
    def rays(s, o, d): return tensor(np.concatenate([o - s.mid, np.broadcast_to(d, o.shape)], 1))
    def hit(s, o, d): return found(s.scene.cast_rays(s.rays(o, d)), lambda h: h["t_hit"].numpy())   # how far, which triangle (-1: none), and where in it: the weights of its corners
    def near(s, q): q = (q - s.mid).astype("f4"); return found(s.scene.compute_closest_points(tensor(q)), lambda h: np.linalg.norm(h["points"].numpy() - q, axis=1))   # the same for the nearest place
    def dark(s, o, d): return s.scene.test_occlusions(s.rays(o, d)).numpy()   # does the ray hit anything?
def found(h, far): i = h["primitive_ids"].numpy().astype("i8"); i[i == 0xffffffff] = -1; b = h["primitive_uvs"].numpy(); return far(h), i, np.stack([1 - b[:, 0] - b[:, 1], b[:, 0], b[:, 1]], 1)
def areas(p, f): n = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]]); a = np.linalg.norm(n, axis=1); return a / 2, n / np.maximum(a, 1e-30)[:, None]   # and the directions they face
def ball(n, low): k = np.arange(n) + .5; y = 1 - k / n * (1 - low); a = np.pi * (1 + 5 ** .5) * k; r = np.sqrt(1 - y * y); return np.stack([r * np.cos(a), y, r * np.sin(a)], 1)   # n directions, evenly spread, down to the height `low`
def sample(p, f, n, seed=0):   # places spread evenly over a surface
    c = np.cumsum(areas(p, f)[0]); r = np.random.default_rng(seed); t = np.searchsorted(c, (np.arange(n) + r.random(n)) / n * c[-1]).clip(0, len(f) - 1); u, v = r.random(n), r.random(n); s = u + v > 1; u[s], v[s] = 1 - u[s], 1 - v[s]; return (np.stack([1 - u - v, u, v], 1)[:, :, None] * p[f[t]]).sum(1)


# ---------- colours: reckoned as light, as a graphics card does it
LIGHT = np.arange(256) / 255; LIGHT = np.where(LIGHT <= .04045, LIGHT / 12.92, ((LIGHT + .055) / 1.055) ** 2.4).astype("f4")
def screen(c): c = np.clip(c, 0, 1); return (np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - .055) * 255 + .5).astype("u1")
def colour(m, tri, w, soft=True):   # what the body shows at these places (triangle, weights of its corners). soft: between four pixels of its picture, else the nearest one
    out = np.empty((len(tri), 3), "f4"); wrap = {33071: lambda x: np.clip(x, 0, 1), 33648: lambda x: 1 - np.abs(x % 2 - 1)}
    def some(a, b):
        t, k = tri[a:b], w[a:b].astype("f4"); mat = m.mat[t]
        for i in np.unique(mat):
            s = np.flatnonzero(mat == i); x = m.mats[i]; c = np.broadcast_to(x.colour, (len(s), 3))
            if x.pic is not None:
                a3 = m.pics[x.pic]; h, n = a3.shape[:2]; flat = a3.reshape(-1, 3); q = (k[s, :, None] * m.uv[t[s]]).sum(1); q = np.stack([wrap.get(x.wrap[j], lambda x: x % 1)(q[:, j]) * (n, h)[j] for j in (0, 1)], 1)
                if soft: q -= .5; o = np.floor(q); g = q - o; o = o.astype("i8"); c = c * sum(LIGHT[flat[(o[:, 1] + v) % h * n + (o[:, 0] + u) % n]] * (np.abs(1 - u - g[:, 0]) * np.abs(1 - v - g[:, 1]))[:, None] for u in (0, 1) for v in (0, 1))
                else: c = c * LIGHT[flat[np.minimum(q[:, 1].astype("i8"), h - 1) * n + np.minimum(q[:, 0].astype("i8"), n - 1)]]
            out[a + s] = c if m.tint is None else c * (k[s, :, None] * m.tint[t[s]]).sum(1)
    parts(len(tri), some); return out


# ---------- upright, cut, turned, in metres
AXES = {"x": (1, 0, 0), "-x": (-1, 0, 0), "y": (0, 1, 0), "-y": (0, -1, 0), "z": (0, 0, 1), "-z": (0, 0, -1)}
def upright(up):   # the smallest turn that makes `up` point up
    a = unit(np.array(AXES[up] if isinstance(up, str) else up, "f8")); x, _, z = np.cross(a, [0, 1, 0]); K = np.array([[0, -z, 0], [z, 0, -x], [0, x, 0]]); return np.eye(3) + K + K @ K / (1 + a[1]) if a[1] > -.999999 else np.diag([1.0, -1, -1])
def tipped(p, make): c = (p.min(0) + p.max(0)) / 2; return (p - c) @ upright(make.get("up", "y")).T + c
def turn_of(make): return make["turn"] if "turn" in make else make["front"] - make["faces"] if "faces" in make and "front" in make else 0
def scale_of(make): return make["scale"] if "scale" in make else make["metres"] / make["units"] if "units" in make and "metres" in make else 1
def unknown(make): return [f'"{a}" (or "{b}")' for a, b in (("faces", "turn"), ("units", "scale")) if a not in make and b not in make]
def cuts(e):   # what is cut off, with the circle as an outline, and in the city with the ground
    k = e.get("make", {}); c, o = dict(k.get("cut", {})), k.get("origin"); ring = np.arange(72) / 36 * np.pi
    if isinstance(c.get("keep"), (int, float)): c["keep"] = [[o[0] + c["keep"] * math.cos(a), o[2] + c["keep"] * math.sin(a)] for a in ring]
    if e.get("on") == "city" and o: c["below"] = max(c.get("below", o[1]), o[1])
    return c
def turned(deg): c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg)); return np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]])   # clockwise as seen from above
def split(m, side, near=True):
    """Triangles that cross the place where `side`, a number for each point, is 0 are cut into three along it. near: which triangles are asked."""
    s = side[m.f] > 0; k = s.sum(1); x = np.flatnonzero((k > 0) & (k < 3) & near)
    if not len(x): return m
    odd = np.where(k[x] == 1, s[x].argmax(1), (~s[x]).argmax(1)); o = (odd[:, None] + [0, 1, 2]) % 3; f = np.take_along_axis(m.f[x], o, 1); d = side[f]; t = np.clip(d[:, :1] / (d[:, :1] - d[:, 1:]), 0, 1).astype("f4")[:, :, None]   # corner 0 is alone on its side; t: where the cut crosses its two edges
    e = np.sort(np.stack([np.repeat(f[:, 0], 2), f[:, 1:].reshape(-1)], 1).astype("i8"), 1); _, first, back = np.unique(e[:, 0] * len(m.p) + e[:, 1], return_index=True, return_inverse=True); a, b = e[first].T; new = m.p[a] + (m.p[b] - m.p[a]) * np.clip(side[a] / (side[a] - side[b]), 0, 1)[:, None]; n = back.reshape(-1, 2) + len(m.p); rest = np.ones(len(m.f), bool); rest[x] = False
    three = lambda a, b, c, ab, ac: np.concatenate([np.stack(q, 1) for q in ((a, ab, ac), (ab, b, c), (ab, c, ac))])
    def cut(c):
        if c is None: return None
        q = np.take_along_axis(c[x], o[:, :, None], 1); e = q[:, :1] + (q[:, 1:] - q[:, :1]) * t; return np.concatenate([c[rest], three(q[:, 0], q[:, 1], q[:, 2], e[:, 0], e[:, 1])])
    r = Thing(**{**vars(m), "p": np.concatenate([m.p, new]), "f": np.concatenate([m.f[rest], three(f[:, 0], f[:, 1], f[:, 2], n[:, 0], n[:, 1])]).astype("i4"), "uv": cut(m.uv), "tint": cut(m.tint), "mat": np.concatenate([m.mat[rest], np.tile(m.mat[x], 3)])}); return only(r, whole(r.f))
def inside(line, x, z):   # does a place lie in an outline?
    r = np.zeros(len(x), bool); q = np.array(line, "f8")
    for (x0, z0), (x1, z1) in zip(q, np.roll(q, -1, 0)):
        if z0 != z1: r ^= ((z0 > z) != (z1 > z)) & (x < (x1 - x0) * (z - z0) / (z1 - z0) + x0)
    return r
def along(m, line):   # cuts the triangles along an outline, so that what is taken away leaves a clean edge
    q = np.array(line, "f8")
    for a, b in zip(q, np.roll(q, -1, 0)):
        d = b - a; t = m.p[:, (0, 2)][m.f]; near = ((t.min(1) <= np.maximum(a, b)) & (t.max(1) >= np.minimum(a, b))).all(1); m = split(m, (m.p[:, 0] - a[0]) * d[1] - (m.p[:, 2] - a[1]) * d[0], near) if d.any() else m
    return m
def shorn(m, off, cut):   # without what does not belong to the temple. Still in the units of the file
    mid = lambda: m.p[m.f].mean(1)
    if off: m = only(m, ~np.isin(m.mat, [i for i, t in enumerate(m.mats) if t.name in off or i in off]))
    for key, s in (("below", -1), ("above", 1)):
        if key in cut: m = split(m, s * (m.p[:, 1] - cut[key])); m = only(m, s * (mid()[:, 1] - cut[key]) <= 0)
    if "keep" in cut: m = along(m, cut["keep"]); c = mid(); m = only(m, inside(cut["keep"], c[:, 0], c[:, 2]))
    for d in cut.get("drop", []):
        lo, hi = d.get("above", -np.inf), d.get("below", np.inf); m = along(m, d["outline"])
        for h in (lo, hi): m = split(m, m.p[:, 1] - h) if np.isfinite(h) else m
        c = mid(); m = only(m, ~(inside(d["outline"], c[:, 0], c[:, 2]) & (c[:, 1] > lo) & (c[:, 1] < hi)))
    return m if len(m.f) else stop("nothing is left after the cuts")
def stood(m, make, cut):   # as it stands on the map: north to -z, in metres, the middle of its base at (0, 0, 0)
    lo, hi = m.p.min(0), m.p.max(0); o = make.get("origin") or [(lo[0] + hi[0]) / 2, cut.get("below", lo[1]), (lo[2] + hi[2]) / 2]; m.p = (m.p - o) @ (turned(turn_of(make)) * scale_of(make)).T; m.origin = o; return m
def groups(n, a, b):   # which of n things hang together by the pairs a, b: each gets the lowest number of its group
    g = np.arange(n)
    while len(a):
        x, y = g[a], g[b]; d = x != y; a, b, x, y = a[d], b[d], x[d], y[d]; np.minimum.at(g, np.maximum(x, y), np.minimum(x, y))
        while (g[g] != g).any(): g = g[g]
    return g
def pieces(m):   # the pieces a body falls into: for each triangle the number of its piece, and of each piece the box and the number of triangles
    g = groups(len(m.p), m.f[:, (0, 1)].reshape(-1), m.f[:, (1, 2)].reshape(-1)); k = np.unique(g[m.f[:, 0]], return_inverse=True)[1]; n = k.max() + 1; lo, hi, q = np.full((n, 3), np.inf), np.full((n, 3), -np.inf), m.p[m.f]; np.minimum.at(lo, k, q.min(1)); np.maximum.at(hi, k, q.max(1)); return k, lo, hi, np.bincount(k)
def swept(m, size):   # without the crumbs that hang in the air around every scan
    k, lo, hi, n = pieces(m); across = np.linalg.norm(hi - lo, axis=1); stay = (across >= size) | (lo[:, 1] < GAP) & (across > size / 4); stay[np.argmax(n)] = True   # small things may stand on the ground: lions, for example
    for _ in range(4):
        rest = ~stay[k]
        if not rest.any(): break
        near = np.full(len(n), np.inf); np.minimum.at(near, k[rest], Body(m.p, m.f[~rest]).near(m.p[m.f[rest]].mean(1))[0]); more = ~stay & (near < GAP) & (across > GAP)
        if not more.any(): break
        stay |= more
    say(f"{int((~stay).sum())} loose pieces taken away, the largest {across[~stay].max(initial=0):.2f} m across; {int(stay.sum())} stay" + "".join(f"\n         a piece of {across[i]:.1f} m stays at {', '.join(f'{v:.1f}' for v in (lo[i] + hi[i]) / 2)}" for i in np.argsort(-across)[1:9] if stay[i] and lo[i, 1] > GAP)); return only(m, stay[k])
def faced(m):   # pieces that are turned inside out are turned back: seen from outside most of their triangles must face the eye
    k, _, _, n = pieces(m); b = Body(m.p, m.f); nor = areas(m.p, m.f)[1]; vote = np.zeros(len(n)); R = np.linalg.norm(np.ptp(m.p, axis=0)); g = (np.arange(500) + .5) / 500 * R - R / 2; x, y = (v.reshape(-1, 1) for v in np.meshgrid(g, g))
    for d in ball(24, 0): u = unit(np.cross(d, [.3, .1, .9])); _, i, _ = b.hit(b.mid + d * R + x * u + y * np.cross(d, u), -d); i = i[i >= 0]; vote += np.bincount(k[i], np.sign(nor[i] @ d), len(n))
    bad = (vote < 0)[k]
    if bad.any(): m.f[bad] = m.f[bad][:, ::-1]; m.uv[bad] = m.uv[bad][:, ::-1]; m.tint = m.tint if m.tint is None else np.where(bad[:, None, None], m.tint[:, ::-1], m.tint); say(f"{int(bad.sum()):,} triangles were inside out")
    return m


# ---------- fewer triangles
def once(f):   # the same triangle twice: one is enough. Front and back of something thin both stay
    s = np.sort(f, 1).astype("u8"); i, m = np.arange(len(f)), f.argmin(1); key = (s[:, 0] * np.uint64(0x9E3779B97F4A7C15) + s[:, 1] * np.uint64(0xC2B2AE3D27D4EB4F) + s[:, 2] * np.uint64(0x165667B19E3779F9)) * np.uint64(2) + (f[i, (m + 1) % 3] < f[i, (m + 2) % 3]); return f[np.sort(np.unique(key, return_index=True)[1])]
def slender(p, f, r, q=None):
    """How much surface lies within r of each triangle (or place q), measured in flat discs of that radius: 1 on a wall, 2 on a thin roof, 0.5 at its corner, and far less on finials and
    tips of spires. Counted with two million places on the surface, in cells of r / 3."""
    lo, h = p.min(0), r / 3; at = lambda q: np.ravel_multi_index((np.floor((q - lo) / h).astype("i8") + 4).T, dim, mode="clip"); dim = tuple(np.ceil(np.ptp(p, axis=0) / h).astype(int) + 8); H = np.bincount(at(sample(p, f, 2_000_000)), minlength=math.prod(dim)).reshape(dim).astype("f4"); S = np.zeros_like(H)
    for x, y, z in np.ndindex(7, 7, 7): w = 3.5 - math.dist((x, y, z), (3, 3, 3)); S += min(1, w) * np.roll(H, (x - 3, y - 3, z - 3), (0, 1, 2)) if w > 0 else 0
    return S.reshape(-1)[at(p[f].mean(1) if q is None else q)] * areas(p, f)[0].sum() / 2e6 / (math.pi * r * r)
def seen(b, q, n, ok):   # can anybody see these places from outside? Rays leave them in all directions but steeply down; one that gets away is enough. ok: seen already
    for d in ball(96, -.25): t = np.flatnonzero(~ok & (n @ d > .05)); ok[t] = ~b.dark(q[t], d) if len(t) else ok[t]
    return ok
def visible(p, f):   # the triangles of which one of four places is seen
    a, n = areas(p, f); b, q, ok = Body(p, f), p[f] + (n * (np.sqrt(a) * .02 + 1e-3)[:, None])[:, None], np.zeros(len(f), bool)
    for w in ((1 / 3, 1 / 3, 1 / 3), (.8, .1, .1), (.1, .8, .1), (.1, .1, .8)): ok = seen(b, np.einsum("k,nkd->nd", np.array(w), q), n, ok)
    return ok
PAIR = [(0, 0), (0, 1), (0, 2), (1, 1), (1, 2), (2, 2)]
def simplify(p, f, target, weight=1.0, edge=1.0, floor=None, rod=None):
    """Joins the two ends of an edge again and again until `target` triangles are left. What that costs is the mean square of the distances from the new point to the planes of
    all triangles that went into it, so a small thing counts as much as a large wall. In each round many edges go at once, but never two that touch the same triangles. weight:
    how much an error counts, for each triangle; edge: for the open rim; floor: the height of a flat cut, whose rim stays at that height; rod: triangles of rods, which must not
    be pinched off: they keep three sides at least."""
    mid = p.mean(0); p = p - mid; f = f.astype("i8"); N = len(p); a, n = areas(p, f); s = a * weight; d = -(n * p[f[:, 0]]).sum(1); Q, W = np.zeros((N, 10)), np.zeros(N)
    plane = lambda s, n, d: np.concatenate([np.stack([s * n[:, i] * n[:, j] for i, j in PAIR], 1), (s * d)[:, None] * n, (s * d * d)[:, None]], 1)   # the square of the distance to a plane, times s, as ten numbers
    for k in range(3): Q += sums(f[:, k], plane(s / 3, n, d), N); W += np.bincount(f[:, k], a / 3, N)
    k = np.flatnonzero(rim(f, N)); x, y = edges(f)[k].T; v = p[y] - p[x]; L = (v * v).sum(1) * edge / 2; u = unit(np.cross(v, n[k % len(f)])); walls = [plane(L, u, -(u * p[x]).sum(1))]   # on every open edge stands a wall
    if floor is not None: h = floor - mid[1]; walls.append(plane(L * 50 * (np.maximum(np.abs(p[x, 1] - h), np.abs(p[y, 1] - h)) < 1e-6 * (1 + abs(floor))), np.tile([0, 1.0, 0], (len(x), 1)), np.full(len(x), -h)))
    for w in walls: Q += sums(x, w, N) + sums(y, w, N)
    w = W * 1e-4; Q[:, 0] += w; Q[:, 3] += w; Q[:, 5] += w; Q[:, 6:9] -= w[:, None] * p; Q[:, 9] += w * (p * p).sum(1)   # a little for every step along the surface: that keeps the triangles even
    ban, when, fresh, dice, turn, stiff = np.zeros(0, "i8"), np.zeros(0, "i8"), np.zeros(N, "i8"), np.random.default_rng(1), 0, np.zeros(N, bool)
    if rod is not None: stiff[f[rod]] = True
    while len(f) > target:
        turn += 1; e = edges(f); key = np.sort(np.minimum(e[:, 0], e[:, 1]) * N + np.maximum(e[:, 0], e[:, 1])); key = key[np.r_[True, key[1:] != key[:-1]]]; a, b = key // N, key % N; x, cost = np.empty((len(key), 3)), np.empty(len(key))
        def price(u, v):   # of some of the edges: the best place for the joined point, where the sum of the squares is least, and that sum
            i, j = a[u:v], b[u:v]; A = Q[i] + Q[j]; B = A[:, 6:9]; q = A.T; c = np.stack([q[3] * q[5] - q[4] ** 2, q[2] * q[4] - q[1] * q[5], q[1] * q[4] - q[2] * q[3], q[0] * q[5] - q[2] ** 2, q[1] * q[2] - q[0] * q[4], q[0] * q[3] - q[1] ** 2], 1); det = (A[:, :3] * c[:, :3]).sum(1)
            y = -np.stack([(c[:, k] * B).sum(1) for k in ((0, 1, 2), (1, 3, 4), (2, 4, 5))], 1) / np.where(np.abs(det) < 1e-300, 1e-300, det)[:, None]; m = (p[i] + p[j]) / 2; far = np.linalg.norm(y - m, axis=1) > 2 * np.linalg.norm(p[i] - p[j], axis=1); y[far] = m[far]   # it can lie anywhere when all is flat: then the middle will do
            x[u:v] = y; cost[u:v] = np.maximum(sum(q[k] * y[:, r] * y[:, s] * (1 if r == s else 2) for k, (r, s) in enumerate(PAIR)) + 2 * (B * y).sum(1) + q[9], 0) / (W[i] + W[j])
        parts(len(key), price, 1 << 16)
        if len(ban): i = np.minimum(np.searchsorted(ban, key), len(ban) - 1); cost[(ban[i] == key) & (np.maximum(fresh[a], fresh[b]) < when[i])] = np.inf   # what could not go is asked again when something beside it has moved
        need, free = (len(f) - target + 1) // 2, int(np.isfinite(cost).sum())
        if not free: break
        k = min(free - 1, max(16, int(min(max(need * 3, free * .05), free * .25)))); pick = np.flatnonzero(cost <= np.partition(cost, k)[k]); rank = np.full(len(key), len(key)); rank[pick[np.argsort(cost[pick] * dice.uniform(.2, 1, len(pick)), kind="stable")]] = np.arange(len(pick))   # the cheap ones, a little shuffled: else a slope of costs lets only its lowest end go
        low = np.full(N, len(key)); np.minimum.at(low, a, rank); np.minimum.at(low, b, rank); low2 = low.copy(); np.minimum.at(low2, a, low[b]); np.minimum.at(low2, b, low[a]); go = pick[(low2[a[pick]] == rank[pick]) & (low2[b[pick]] == rank[pick])]
        # no triangle may turn over or become a splinter
        to = np.full(N, -1); to[a[go]] = to[b[go]] = np.arange(len(go)); t = to[f]; c = t.max(1); one = np.flatnonzero((c >= 0) & ((t >= 0).sum(1) == 1)); old = p[f[one]]; new = np.where(t[one][:, :, None] >= 0, x[go][t[one]], old); n0, n1 = (np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]) for q in (old, new)); l0, l1 = np.linalg.norm(n0, axis=1), np.linalg.norm(n1, axis=1)
        q0, q1 = (l / np.maximum(np.max([((q[:, i] - q[:, i - 1]) ** 2).sum(1) for i in range(3)], 0), 1e-30) for l, q in ((l0, old), (l1, new))); bad = ((n0 * n1).sum(1) < .2 * l0 * l1) & (q0 > 1e-3) | (q1 < .02) & (q1 < q0 * .7); no = np.zeros(len(go), bool); no[c[one[bad]]] = True
        k = np.flatnonzero(stiff[a[go]] & stiff[b[go]] & ~no)
        if len(k):   # on a rod the two ends may only have those neighbours in common that lie in their own triangles: else a ring of three would close to a line
            own = np.bincount(c[(t >= 0).sum(1) == 2], minlength=len(go))[k]; e = stiff[a] | stiff[b]; u, v = np.concatenate([a[e], b[e]]), np.concatenate([b[e], a[e]]); order = np.argsort(u, kind="stable"); u, v = u[order], v[order]; mine = []
            for q in (a[go[k]], b[go[k]]): i, j = np.searchsorted(u, q), np.searchsorted(u, q, "right"); r = np.repeat(np.arange(len(k)), j - i); mine.append(r * N + v[np.arange(len(r)) - np.repeat(np.r_[0, np.cumsum(j - i)[:-1]], j - i) + np.repeat(i, j - i)])
            shared = np.sort(np.concatenate(mine)); shared = shared[1:][shared[1:] == shared[:-1]] // N; no[k[np.bincount(shared, minlength=len(k)) > own]] = True
        ban, i = np.unique(np.concatenate([key[go[no]], ban]), return_index=True); when = np.concatenate([np.full(int(no.sum()), turn), when])[i]; go = go[~no]; go = go[np.argsort(cost[go], kind="stable")[:need]]
        i, j = a[go], b[go]; stiff[i] |= stiff[j]; hot = np.zeros(N, bool); hot[i] = hot[j] = True; hot = hot[f].any(1); fresh[f[hot]] = turn; p[i] = x[go]; Q[i] += Q[j]; W[i] += W[j]; to = np.arange(N); to[j] = i; g = to[f[hot]]; f = np.concatenate([f[~hot], once(g[whole(g)])])
    r = tidy(Thing(p=p + mid, f=f)); return r.p, r.f.astype("i8")
def fit(p, f, old, floor=None, rounds=2, n=400_000):
    """Moves the points of the small body until its triangles run through the middle of the old surface: places all over that one pull at the triangle nearest to them, and all
    points together settle where the squares are least (conjugate gradients)."""
    s, p, N = sample(old.p, old.f, n) + old.mid, p.copy(), len(p); k = f.reshape(-1)
    for _ in range(rounds):
        d, t, w = Body(p, f).near(s); use = d < np.quantile(d, .999); g, w, q = f[t[use]], w[use], s[use]; k = g.reshape(-1); D = np.bincount(k, (w * w).reshape(-1), N); hold = .02 * np.maximum(D, 1)[:, None]
        A = lambda x: sums(k, (w[:, :, None] * (w[:, :, None] * x[g]).sum(1, keepdims=True)).reshape(-1, 3), N) + hold * x
        x, M = p.copy(), 1 / (D[:, None] + hold); r = sums(k, (w[:, :, None] * q[:, None]).reshape(-1, 3), N) + hold * p - A(x); v = z = M * r; e = (r * z).sum(0)
        for _ in range(40): y = A(v); step = e / np.maximum((v * y).sum(0), 1e-30); x += step * v; r -= step * y; z = M * r; e, last = (r * z).sum(0), e; v = z + e / np.maximum(last, 1e-30) * v
        if floor is not None: low = np.abs(p[:, 1] - floor) < 1e-3; x[low, 1] = floor
        a, b = (np.cross(q[f[:, 1]] - q[f[:, 0]], q[f[:, 2]] - q[f[:, 0]]) for q in (p, x)); stay = f[(a * b).sum(1) < .2 * np.linalg.norm(a, axis=1) * np.linalg.norm(b, axis=1)]; x[stay] = p[stay]; p = x
    return p
def closed(p, f, around):   # holes in the skin whose rim is not longer than `around` get a lid: a fan of triangles to their middle
    e = edges(f)[rim(f, len(p))]; g = groups(len(p), e[:, 0], e[:, 1])[e[:, 0]]; long = np.bincount(g, np.linalg.norm(p[e[:, 0]] - p[e[:, 1]], axis=1), len(p)); k = long[g] < around
    if not k.any(): return p, f, 0
    ids, i = np.unique(g[k], return_inverse=True); a, b = e[k].T; return np.concatenate([p, sums(i, p[a], len(ids)) / np.bincount(i)[:, None]]), np.concatenate([f, np.stack([b, a, len(p) + i], 1)]), len(ids)
def skirted(p, f, down):   # a curtain from the outer rim downwards, by so many metres or to the ground
    e = edges(f)[rim(f, len(p))]; g = groups(len(p), e[:, 0], e[:, 1])[e[:, 0]]; long = np.bincount(g, np.linalg.norm(p[e[:, 0]] - p[e[:, 1]], axis=1), len(p)); a, b = e[long[g] > .2 * long.max()].T; k = np.unique(np.r_[a, b]); to = np.zeros(len(p), "i8"); to[k] = np.arange(len(k)) + len(p); q = p[k] * [1, 0, 1] if down == "ground" else p[k] - [0, down, 0]; g = np.concatenate([np.stack([b, a, to[a]], 1), np.stack([b, to[a], to[b]], 1)]); p = np.concatenate([p, q]); return p, np.concatenate([f, g[areas(p, g)[0] > 1e-5]])


# ---------- the new picture
def normals(p, f, crease=CREASE):
    """A direction for every corner: the triangles around a point that are flatter to each other than `crease` share one, across a sharp edge there are two. The noise is calmed first."""
    a, n = areas(p, f); c = f.reshape(-1); order = np.argsort(c, kind="stable"); many = np.bincount(c, minlength=len(p)); k = many[c]; me = np.repeat(np.arange(len(c)), k); he = order[(np.r_[0, np.cumsum(many)][c])[me] + np.arange(len(me)) - np.repeat(np.r_[0, np.cumsum(k)[:-1]], k)]; x, y = me // 3, he // 3; g = n   # me, he: all pairs of corners that share a point
    for _ in range(2): g = unit(sums(x, (a[y] * np.exp(-np.maximum(1 - (g[x] * g[y]).sum(1), 0) / .06))[:, None] * g[y], len(f)))
    q = p[f]; e = [unit(q[:, (k + 1) % 3] - q[:, k]) for k in range(3)]; angle = np.stack([np.arccos(np.clip(-(e[k] * e[k - 1]).sum(1), -1, 1)) for k in range(3)], 1).reshape(-1); near = (g[x] * g[y]).sum(1) > math.cos(math.radians(crease)); t = np.arange(len(c)) // 3; k = groups(len(c), me[near], he[near]); r = unit(sums(k, angle[:, None] * g[t], len(c))[k]); bad = (r * g[t]).sum(1) < .2; r[bad] = g[t][bad]; return r.reshape(-1, 3, 3)
def calm(p, f, rounds=6):   # the shape without its noise, but not smaller (one step in, one step out): only for seeing what may lie in one scrap of the picture
    e = np.unique(np.sort(edges(f), 1), axis=0); a, b = np.concatenate([e, e[:, ::-1]]).T; n = np.maximum(np.bincount(a, minlength=len(p)), 1)[:, None]; q = p - p.mean(0)
    for i in range(2 * rounds): q = q + (.5, -.53)[i % 2] * (sums(a, q[b], len(p)) / n - q)
    return q
def unfolded(p, f, size, bare, gap=2):
    """The body laid out flat: which point each new one was, the triangles of the new ones, their places from 0 to 1, and how many scraps there are. xatlas cuts it into scraps; what can
    hardly be seen from above the ground gets smaller ones, and so does the skirt, the triangles from `bare` on; then they are packed again and again until the largest scale is found at which all fit into the square."""
    a, c = xatlas.Atlas(), xatlas.ChartOptions(); a.add_mesh(calm(p, f).astype("f4"), f.astype("u4")); c.max_cost = 4; a.generate(c, xatlas.PackOptions()); v, i, uv = a.get_mesh(0); uv = uv * [a.width, a.height]
    if not (v[i] == f).all(): stop("xatlas gave back other triangles")
    b, (area, n) = Body(p, f), areas(p, f); q = p[f].mean(1) + n * (np.sqrt(area) * .02 + 1e-3)[:, None]; D = ball(64, .02); view = sum(np.maximum(n @ d, 0) * ~b.dark(q, d) for d in D) / len(D); view[bare:] = 0; k = groups(len(v), i[:, (0, 1)].reshape(-1).astype("i8"), i[:, (1, 2)].reshape(-1).astype("i8")); t = k[i[:, 0]]; worth = np.bincount(t, view * area, len(v)) / np.maximum(np.bincount(t, area, len(v)), 1e-12); uv = (uv * np.clip(np.sqrt(worth / .1), .4, 1)[k][:, None]).astype("f4")
    x, y = uv[i[:, 1]] - uv[i[:, 0]], uv[i[:, 2]] - uv[i[:, 0]]; full = size / math.sqrt(np.abs(x[:, 0] * y[:, 1] - x[:, 1] * y[:, 0]).sum() / 2); lo, hi, best = .3 * full, full, None
    for _ in range(9):
        r, o = xatlas.Atlas(), xatlas.PackOptions(); o.resolution, o.padding, o.blockAlign, o.texels_per_unit = size, gap, True, (lo + hi) / 2; r.add_uv_mesh(uv, i); r.generate(c, o)
        if r.atlas_count == 1: best, lo = r, (lo + hi) / 2
        else: hi = (lo + hi) / 2
    if not best: stop("the scraps do not fit into the picture")
    u, i, uv = best.get_mesh(0); return v[u].astype("i8"), i.astype("i8"), uv * [best.width / size, best.height / size], a.chart_count
def bake(m, old, p, f, uv, nor, size, fine, reach, bare, sky=None):
    """The picture of the small body: fine x fine places for each pixel, and for each a ray from `reach` above the small surface onto the old one. Where it meets nothing that faces it, the
    nearest place of the old surface counts. The skirt, the triangles from `bare` on, takes its colours from here and there above the rim. sky: triangles of the scan that show the sky, and the
    body of all others: those take the colour of the nearest one that does not."""
    flat = Body(np.concatenate([uv * size, np.zeros((len(uv), 1))], 1), f); face = areas(old.p, old.f)[1]; img, cover, lost = np.zeros((size, size, 3), "f4"), np.zeros((size, size), "f4"), 0; g = (np.arange(size * fine) + .5) / fine; dice = np.random.default_rng(2)
    for y0 in range(0, size, 128):
        y1 = min(size, y0 + 128); X, Y = (v.reshape(-1) for v in np.meshgrid(g, g[y0 * fine:y1 * fine])); _, i, w = flat.hit(np.stack([X, Y, X * 0 + 1], 1), [0, 0, -1.0]); on = np.flatnonzero(i >= 0)
        if not len(on): continue
        i, w = i[on], w[on][:, :, None]; q, n = (w * p[f[i]]).sum(1), unit((w * nor[i]).sum(1)); k = np.flatnonzero(i >= bare); q[k] += dice.normal(0, .5, (len(k), 3)) * [1, .5, 1] + [0, .5, 0]; n[k] = [0, -1, 0]; t, tri, tw = old.hit(q + n * reach, -n); good = (tri >= 0) & (t < 2 * reach); good &= (face[tri] * n).sum(1) > .1; rest = np.flatnonzero(~good); lost += len(rest)
        if len(rest): _, tri[rest], tw[rest] = old.near(q[rest])
        if sky: rest = np.flatnonzero(sky[0][tri]); _, k, tw[rest] = sky[1].near(q[rest]) if len(rest) else (0, rest, tw[rest]); tri[rest] = sky[2][k]
        k = (Y[on].astype("i8") - y0) * size + X[on].astype("i8"); n = (y1 - y0) * size; c = np.bincount(k, minlength=n); img[y0:y1] = (sums(k, colour(m, tri, tw), n) / np.maximum(c, 1)[:, None]).reshape(-1, size, 3); cover[y0:y1] = c.reshape(-1, size)
    return img, cover, lost / max(1, cover.sum())
def spread(img, w, ring=4):   # colour for the pixels between the scraps: a few rings as their neighbours are, the rest soft, so that it packs small
    roll = lambda a, y, x: np.roll(a, (y, x), (0, 1)); w = (w > 0).astype("f4"); img = img.copy(); side = [(y, x) for y in (-1, 0, 1) for x in (-1, 0, 1) if y or x]
    for _ in range(ring): c = sum(roll(w, *s) for s in side); new = (w == 0) & (c > 0); s = sum(roll(img * w[..., None], *s) for s in side); img[new] = s[new] / c[new][:, None]; w[new] = 1
    levels = [(img, w)]
    while len(levels[-1][0]) > 1: a, b = levels[-1]; h = len(a) // 2; c = b.reshape(h, 2, h, 2).sum((1, 3)); levels.append(((a * b[..., None]).reshape(h, 2, h, 2, 3).sum((1, 3)) / np.maximum(c, 1e-9)[..., None], np.minimum(c, 1)))
    full = levels[-1][0]
    for a, b in levels[-2::-1]: up = full.repeat(2, 0).repeat(2, 1); full = np.where(b[..., None] > 0, a, (2 * up + roll(up, 1, 0) + roll(up, 0, 1)) / 4)
    return full


# ---------- the file
def write(path, name, p, f, uv, nor, picture, credit):
    n = np.rint(nor.reshape(-1, 3) * 127).astype("i4"); u, back = np.unique(np.concatenate([f.reshape(-1)[:, None], n], 1), axis=0, return_inverse=True); f = back.reshape(-1); order = np.argsort(np.unique(f, return_index=True)[1]); to = np.empty(len(u), "i8"); to[order] = np.arange(len(u)); f = to[f]; u = u[order]; k, count = u[:, 0], len(u)   # one point for each pair of place and direction, in the order in which the triangles ask for them
    lo = p.min(0); long = float((p.max(0) - lo).max()); P, D = np.zeros((count, 4), "<u2"), np.zeros((count, 4), "i1"); P[:, :3] = np.rint((p[k] - lo) / long * 65535); D[:, :3] = u[:, 1:]; T = np.rint(np.clip(uv[k], 0, 1) * 65535).astype("<u2"); I = f.astype("<u2" if count < 65535 else "<u4"); blob, views = bytearray(), []
    for a, target, stride in ((P, 34962, 8), (D, 34962, 4), (T, 34962, 4), (I, 34963, 0), (np.frombuffer(picture, "u1"), 0, 0)): blob += bytes(-len(blob) % 4); views.append({"buffer": 0, "byteOffset": len(blob), "byteLength": a.nbytes, **({"byteStride": stride} if stride else {}), **({"target": target} if target else {})}); blob += a.tobytes()
    blob += bytes(-len(blob) % 4); used = ["KHR_mesh_quantization", "EXT_texture_webp"]; of = lambda view, form, kind, n=count, **more: {"bufferView": view, "componentType": form, "count": n, "type": kind, **more}
    js = {"asset": {"version": "2.0", "generator": "tools/make-temples.py", **({"copyright": credit} if credit else {})}, "extensionsUsed": used, "extensionsRequired": used, "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [{"name": name, "mesh": 0, "translation": [float(v) for v in lo], "scale": [long] * 3}], "buffers": [{"byteLength": len(blob)}], "bufferViews": views,
          "meshes": [{"name": name, "primitives": [{"attributes": {"POSITION": 0, "NORMAL": 1, "TEXCOORD_0": 2}, "indices": 3, "material": 0}]}], "materials": [{"name": name, "doubleSided": True, "pbrMetallicRoughness": {"baseColorTexture": {"index": 0}, "metallicFactor": 0, "roughnessFactor": 1}}],
          "textures": [{"sampler": 0, "extensions": {"EXT_texture_webp": {"source": 0}}}], "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 33071, "wrapT": 33071}], "images": [{"bufferView": 4, "mimeType": "image/webp"}],
          "accessors": [of(0, 5123, "VEC3", normalized=True, min=P[:, :3].min(0).tolist(), max=P[:, :3].max(0).tolist()), of(1, 5120, "VEC3", normalized=True), of(2, 5123, "VEC2", normalized=True), of(3, 5123 if I.itemsize == 2 else 5125, "SCALAR", len(I))]}
    j = json.dumps(js, ensure_ascii=False, separators=(",", ":")).encode(); j += b" " * (-len(j) % 4)
    with open(path + ".part", "wb") as o: o.write(struct.pack("<4sII", b"glTF", 2, 28 + len(j) + len(blob)) + struct.pack("<I4s", len(j), b"JSON") + j + struct.pack("<I4s", len(blob), b"BIN\0") + blob)
    os.replace(path + ".part", path); return count, P.nbytes + D.nbytes + T.nbytes + I.nbytes


# ---------- pictures, seen without perspective
SIDES = {"south": ((1, 0, 0), (0, 1, 0)), "east": ((0, 0, -1), (0, 1, 0)), "north": ((-1, 0, 0), (0, 1, 0)), "west": ((0, 0, 1), (0, 1, 0)), "above": ((1, 0, 0), (0, 0, -1))}   # from where, and what is right and up in the picture
def axes(az, el): a, e = math.radians(az), math.radians(el); right = np.array([math.cos(a), 0, -math.sin(a)]); back = np.array([math.sin(a) * math.cos(e), math.sin(e), math.cos(a) * math.cos(e)]); return right, np.cross(back, right)
def shot(m, body, right, up, mid, half, px, fine=2, clay=False):   # half: how far the picture goes to the right and up from mid; px: pixels a metre. Gives the picture and what of each pixel is body
    right, up = np.array(right, "f8"), np.array(up, "f8"); back = np.cross(right, up); W, H = (max(1, round(2 * h * px)) for h in half); n, far = W * fine, np.linalg.norm(np.ptp(body.p, axis=0)) * 2 + np.linalg.norm(mid - body.mid); acc, there = np.full((H * fine, n, 3), LIGHT[236], "f4"), np.zeros((H * fine, n), "f4")
    for a in range(0, H * fine, 512):
        j = np.arange(a, min(H * fine, a + 512)); x = np.tile((np.arange(n) + .5) / fine / px - half[0], len(j))[:, None]; y = np.repeat(half[1] - (j + .5) / fine / px, n)[:, None]; _, i, w = body.hit(mid + back * far + x * right + y * up, -back); ok = np.flatnonzero(i >= 0)
        if not len(ok): continue
        if clay: q = body.p[body.f[i[ok]]]; s = unit(np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])); s = s * np.sign(s @ back)[:, None]; c = np.repeat(.06 + .7 * np.maximum(s @ unit(back + up * .7 - right * .7), 0)[:, None], 3, 1)
        else: c = colour(m, i[ok], w[ok], False)
        acc[a:a + 512].reshape(-1, 3)[ok] = c; there[a:a + 512].reshape(-1)[ok] = 1
    return acc.reshape(H, fine, W, fine, 3).mean((1, 3)), there.reshape(H, fine, W, fine).mean((1, 3))
def nice(x): k = 10 ** math.floor(math.log10(x)); return next(k * s for s in (1, 2, 5, 10) if k * s >= x)
def grid(im, right, up, mid, half, px, title, unit_name, lines=()):   # numbers at the edges, blue lines (red at 0), and lines of its own: [(points [[x, y, z], ...], colour)]
    M, T, (H, W) = 62, 34, im.shape[:2]; out = Image.new("RGB", (W + M + 14, H + T + 58), "white"); out.paste(Image.fromarray(screen(im)), (M, T)); d = ImageDraw.Draw(out, "RGBA"); small, big = ImageFont.load_default(15), ImageFont.load_default(20); step = nice(max(half) * 2 / 15); digits = max(0, -math.floor(math.log10(step) + 1e-9))
    for k, axis in enumerate((right, up)):
        a = int(np.argmax(np.abs(axis))); s = axis[a]
        for v in np.arange(math.ceil((mid[a] - half[k]) / step), math.floor((mid[a] + half[k]) / step) + 1):
            c = (v * step - mid[a]) * s; q = M + (half[0] + c) * px if k == 0 else T + (half[1] - c) * px; tone = (220, 30, 30, 200) if v == 0 else (20, 60, 200, 140 if v % 5 == 0 else 60); word = f"{v * step:.{digits}f}"
            if k == 0: d.line([(q, T), (q, T + H)], tone, 1); d.text((q, T + H + 6), word, "black", small, anchor="ma")
            else: d.line([(M, q), (M + W, q)], tone, 1); d.text((M - 6, q), word, "black", small, anchor="rm")
        d.text((M + W / 2, T + H + 30) if k == 0 else (8, 4), f"{'xyz'[a]} in {unit_name}, {'larger' if s > 0 else 'smaller'} to the right" if k == 0 else f"{'xyz'[a]}", (20, 60, 200), big, anchor="ma" if k == 0 else "la")
    for pts, tone in lines: q = [(M + (half[0] + (np.array(v) - mid) @ right) * px, T + (half[1] - (np.array(v) - mid) @ up) * px) for v in pts]; d.line(q, tone, 2)
    d.text((M + 20, 5), title, "black", big); return out
def pictures(m, body, name, title, unit_name, lines=lambda side: (), room=1.05, long=1500):   # the four sides and the view from above (with more room around it), each with its grid, and all five in clay on one sheet
    os.makedirs(LOOK, exist_ok=True); lo, hi = body.p.min(0) + body.mid, body.p.max(0) + body.mid; mid, size, clay = (lo + hi) / 2, (hi - lo) * 1.05, []; px = long / size.max()
    for side, (right, up) in SIDES.items():
        right, up = np.array(right, "f8"), np.array(up, "f8"); half = tuple(np.abs(v) @ size / 2 * (room / 1.05 if side == "above" else 1) for v in (right, up)); at = (mid, half, px / (room / 1.05 if side == "above" else 1)); grid(shot(m, body, right, up, *at)[0], right, up, *at, f"{title}, {'seen from ' + side if side == 'above' else f'the {side} side'}", unit_name, lines(side)).save(f"{LOOK}/{name}-{side}.png"); clay.append(Image.fromarray(screen(shot(m, body, right, up, *at[:2], at[2] / 2, clay=True)[0])))
    sheet = Image.new("RGB", (max(clay[0].width + clay[1].width, clay[4].width), clay[0].height * 2 + clay[4].height + 20), "white"); w, h = clay[0].size
    for im, at in zip(clay, ((0, 0), (w, 0), (0, h + 10), (w, h + 10), (0, 2 * h + 20))): sheet.paste(im, at)
    sheet.save(f"{LOOK}/{name}-clay.png"); say(f"pictures: {LOOK}/{name}-south.png, -east, -north, -west, -above, and -clay (the shape alone)")


# ---------- what a person wants to know before the numbers can be written down
def middle(angle, weight, wide):   # the direction, modulo 90 degrees, around which most of these lie
    h = np.bincount(np.floor(angle % 90 * 4).astype("i8") % 360, weight, 360); h = sum(np.roll(h, i) for i in range(-4, 5)); a = (h.argmax() + .5) / 4
    for _ in range(3): d = (angle - a + 45) % 90 - 45; k = np.abs(d) < wide; a += np.average(d[k], weights=weight[k] + 1e-12)
    return (a + 45) % 90 - 45
def lies(x, z, deg): a = turned(-deg); q = np.stack([x, x * 0, z], 1) @ a.T; return np.ptp(q[:, 0]), np.ptp(q[:, 2])   # how long and wide a thing is, measured along walls that run at `deg`
def ground(p, f):   # the direction in which its level parts look, the heights of the largest of them, and how its walls run (degrees clockwise from the axes)
    a, n = areas(p, f); up = np.array([0, 1.0, 0]); c = n @ up
    for cone in (20, 12, 6, 3, 3): c = n @ up; k = np.abs(c) > math.cos(math.radians(cone)); up = unit((a[k] * np.sign(c[k])) @ n[k]) if k.any() else up
    y = p[f].mean(1) @ up; k = n @ up > math.cos(math.radians(5)); lo, hi = np.quantile(y, (.001, .999)); h = np.bincount(np.clip((y[k] - lo) / (hi - lo + 1e-9) * 200, 0, 200).astype("i8"), a[k], 201); h3 = h + np.roll(h, 1) + np.roll(h, -1); flat = []
    for _ in range(4): i = int(h3.argmax()); flat.append((lo + (i + .5) / 200 * (hi - lo), h3[i])); h3[max(0, i - 4):i + 5] = 0
    k = np.abs(n @ up) < .15; q = n[k] @ upright(up).T; return up, flat, middle(np.degrees(np.arctan2(q[:, 0], -q[:, 2])), a[k], 8) if k.any() else 0.0
def outlines(at, reach=70):   # the plain houses of the map around a place, from web/buildings.bin (make-buildings.py describes it)
    if not os.path.exists(HOUSES): return []
    b = open(HOUSES, "rb").read(); n, i, X, Z, r = int.from_bytes(b[4:8], "little"), 12, 0, 0, []
    def whole_number():
        nonlocal i; v = s = 0
        while True:
            c = b[i]; i += 1; v |= (c & 127) << s; s += 7
            if c < 128: return v
    signed = lambda: (lambda v: -(v + 1) // 2 if v & 1 else v // 2)(whole_number())
    for _ in range(n):
        X += signed(); Z += signed(); m, _ = whole_number(), whole_number(); x, z = X, Z; q = [(x / 10, z / 10)]
        for _ in range(m - 1): x += signed(); z += signed(); q.append((x / 10, z / 10))
        if abs(X / 10 - at[0]) < reach and abs(Z / 10 - at[1]) < reach: r.append(q)
    return r


# ---------- the commands
def scan_of(e):   # the raw file of an entry
    name = e.get("make", {}).get("uid") or (re.findall(r"[0-9a-f]{32}", e.get("credit", {}).get("url", "")) or [e["id"]])[0]; return next((f for f in (f"{RAW}/{name}{x}" for x in (".glb", ".zip", ".gltf")) if os.path.exists(f)), None), name
def introduce(m, path):
    t = m.told; say(f"{path}: {os.path.getsize(path) / 1e6:.0f} MB{', ' + t.title if t.title else ''}{', written by ' + t.by if t.by else ''}")
    print(f"         {t.triangles:,} triangles in {t.pieces} pieces, {t.points:,} points, {len(m.p):,} after joining the doubled ones" + (f" (closer than {t.joint:.2g})" if t.joint else "") + (f"; {t.empty:,} triangles without any surface left out" if t.empty else ""))
    for i in np.unique(m.mat): x = m.mats[i]; print(f"         material {i} \"{x.name}\": {(m.mat == i).sum():,} triangles, {'picture ' + str(x.pic) + ': ' + t.pictures[x.pic] if x.pic is not None else 'no picture'}, colour {'#%02x%02x%02x' % tuple(screen(x.colour))}{', see-through (drawn solid here)' if x.clear else ''}")
    if m.tint is not None: print("         and colours at its points")
    if t.uses: print(f"         extensions: {', '.join(t.uses)}")
def look(what):
    e = ENTRIES.get(what); path, name = scan_of(e) if e else (what, os.path.splitext(os.path.basename(what))[0])
    if not path or not os.path.exists(path): stop(f"{what} is neither a file nor a temple of {BOOK} whose scan is in {RAW}/ ({name}.glb or .zip)")
    make = e.get("make", {}) if e else {}; m = read(path); introduce(m, path); U = upright(make.get("up", "y")); m.p = tipped(m.p, make); up, flat, wall = ground(m.p, m.f); k, lo, hi, n = pieces(m); size = np.linalg.norm(np.ptp(m.p, axis=0)); small = np.linalg.norm(hi - lo, axis=1) < size / 40; lo, hi = m.p.min(0), m.p.max(0); lean = math.degrees(math.acos(min(1, up[1])))
    print(f"         upright, in units of the file: " + ", ".join(f"{a} {l:.3f} to {h:.3f} ({h - l:.3f})" for a, l, h in zip("xyz", lo, hi)))
    print(f"         its level parts lean by {lean:.1f} degrees" + (f": \"up\": [{', '.join(f'{v:.4f}' for v in up @ U)}] would make them level" if lean > .3 else ", that is straight enough"))
    print("         level parts at the heights " + ", ".join(f"{y:.3f} ({a:.3g} square units)" for y, a in sorted(flat)) + (" (once it is level)" if lean > .3 else "")); print("         its walls run {:+.1f} degrees from the axes, clockwise seen from above: \"faces\" is {:.1f}, {:.1f}, {:.1f} or {:.1f} if the front stands square to them".format(wall, *((wall + 90 * i) % 360 for i in range(4))))
    print(f"         {len(n):,} loose pieces, {int(small.sum()):,} of them small ({(small[k]).mean():.2%} of the triangles)")
    cut = cuts(e or {}); ring = lambda q, y: [[x, y, z] for x, z in [*q, q[0]]]; o = make.get("origin"); a = math.radians(make.get("faces", 0)); tip = lambda r, t: [o[0] + r * math.sin(t), 0, o[2] - r * math.cos(t)]
    def drawn(side):   # green: what stays; orange: what is dropped; magenta: the origin, with an arrow to where the front looks
        if side == "above": return ([(ring(cut["keep"], 0), (0, 140, 60, 255))] if "keep" in cut else []) + [(ring(d["outline"], 0), (230, 90, 0, 255)) for d in cut.get("drop", [])] + ([([tip(size / 60, a + math.pi), tip(size / 8, a), tip(size / 10, a - .12), tip(size / 10, a + .12), tip(size / 8, a)], (220, 0, 120, 255)), ([tip(size / 60, a - math.pi / 2), tip(size / 60, a + math.pi / 2)], (220, 0, 120, 255))] if o else [])
        return [([lo * [1, 0, 1] + [0, y, 0], hi * [1, 0, 1] + [0, y, 0]], (0, 140, 60, 255)) for y in (cut.get("below"), cut.get("above")) if y is not None] + ([([[lo[0], o[1], lo[2]], [hi[0], o[1], hi[2]]], (220, 0, 120, 255))] if o else [])
    pictures(m, Body(m.p, m.f), f"{what if e else name}-file", what if e else name, "units of the file", drawn)
    if not e: return
    if unknown(make): print(f"         still to be read off these pictures: {' and '.join(unknown(make))}. What follows takes the scan as it is")
    m = swept(stood(shorn(m, make.get("leave", []), cut), make, cut), make.get("loose", 2)); body = Body(m.p, m.f); _, _, wall = ground(m.p, m.f); lo, hi = m.p.min(0), m.p.max(0); low = m.p[m.p[:, 1] < lo[1] + .12 * (hi[1] - lo[1])]
    say(f"on the map, one unit is {scale_of(make):.4g} m and it is turned by {turn_of(make):+.1f} degrees: {hi[0] - lo[0]:.1f} m from west to east, {hi[2] - lo[2]:.1f} from north to south, {hi[1]:.1f} high, {lo[1]:.1f} at the lowest"); print("         along its walls ({:+.1f} degrees): {:.1f} x {:.1f} m, its lowest eighth {:.1f} x {:.1f} m".format(wall, *lies(m.p[:, 0], m.p[:, 2], wall), *lies(low[:, 0], low[:, 2], wall)))
    at, hide = e.get("at"), e.get("hide") or []; put = lambda q: ring([(x - at[0], z - at[1]) for x, z in q], 0); town = [] if not at or e.get("on") == "terrain" else [(put(q), (90, 90, 90, 200)) for q in outlines(at)] + [(put(q), (220, 0, 120, 255)) for q in hide]
    for q in hide if at else []:
        a = np.array(q, "f8"); d = np.roll(a, -1, 0) - a; run = middle(np.degrees(np.arctan2(d[:, 0], -d[:, 1])), np.hypot(*d.T), 12); print("         an outline of \"hide\" is {:.1f} x {:.1f} m and runs at {:+.1f} degrees: {} for the same direction".format(*lies(a[:, 0], a[:, 1], run), run, "\"turn\": " + " or ".join(f"{(turn_of(make) + run - wall + 90 * i + 180) % 360 - 180:.1f}" for i in range(4))))
    pictures(m, body, f"{what}-map", what, "metres", lambda side: town if side == "above" else [], 1.4 if town else 1.05)

def silhouette(old, new, mid, R, px):   # outlines from 17 sides: what is lost and what is new, as shares of the old one, and how far the worst lost place is from the new outline
    lost = more = total = worst = 0; n = int(2 * R * px); g = (np.arange(n) + .5) / px - R
    for az, el in [(k * 30, 8) for k in range(12)] + [(k * 90 + 45, 40) for k in range(4)] + [(0, 89.9)]:
        right, up = axes(az, el); back = np.cross(right, up); o = (mid + back * 4 * R + g[None, :, None] * right - g[:, None, None] * up).reshape(-1, 3); a, b = (s.dark(o, -back).reshape(n, n) for s in (old, new)); gone = a & ~b; lost += gone.sum(); more += (b & ~a).sum(); total += a.sum(); edge = b & ~(np.roll(b, 1, 0) & np.roll(b, -1, 0) & np.roll(b, 1, 1) & np.roll(b, -1, 1)); q, e = np.argwhere(gone), np.argwhere(edge)
        if len(q) and len(e): q = q[::max(1, len(q) // 4000)]; worst = max(worst, max(np.sqrt(((q[i:i + 256, None] - e) ** 2).sum(2).min(1).max()) for i in range(0, len(q), 256)))
    return lost / total, more / total, worst / px
def measure(m, old, path, bare):   # reads the finished file again and holds it against what can be seen of the scan
    s = read(path); f = s.f[:bare]; new = Body(s.p, f); q = lambda a: (a.mean() * 100, np.quantile(a, .95) * 100, a.max() * 100); there = q(old.near(sample(s.p, f, 1_000_000))[0]); a = sample(old.p, old.f, 500_000) + old.mid; _, t, _ = old.near(a); n = areas(old.p, old.f)[1][t]; back = q(new.near(a[seen(old, a + n * .003, n, np.zeros(len(a), bool))])[0]); R = np.linalg.norm(np.ptp(old.p, axis=0)) / 2; lost, more, worst = silhouette(old, new, old.mid, R, 700 / R); diff = []
    for az, el in ((20, 15), (110, 15), (200, 15), (290, 15), (45, 50)):
        right, up = axes(az, el); half = (R, R); (a, x), (b, y) = (shot(k, body, right, up, old.mid, half, (450 if bare > 5000 else 60) / R, 2 if bare > 5000 else 8) for k, body in ((m, old), (s, Body(s.p, s.f)))); k = (x == 1) & (y == 1); diff.append(np.abs(screen(a)[k].astype("f4") - screen(b)[k]).mean(1))
    d = np.concatenate(diff); print("         from its surface to the scan: {:.2f} cm on the average, 95% under {:.1f}, the worst {:.0f}; from the scan to it: {:.2f}, {:.1f}, {:.0f} cm".format(*there, *back)); tip = (old.p[:, 1].max() + old.mid[1] - s.p[:, 1].max()) * 100; print(f"         its outline from 17 sides: {lost:.2%} lost, {more:.2%} added, the worst place {worst * 100:.0f} cm; its highest point is {abs(tip):.1f} cm {'lower' if tip > 0 else 'higher'}")
    print(f"         colours, seen from {'near' if bare > 5000 else 'afar'}: {d.mean():.1f} of 255 off on the average, 95% under {np.quantile(d, .95):.0f}"); return s
def make(name):
    e = ENTRIES[name]; path, raw = scan_of(e); k = e.get("make", {}); lacks = unknown(k)
    if lacks: stop(f"{name} would get a wrong size or direction: its \"make\" lacks {' and '.join(lacks)}. look {name}, read them off the pictures, and put them in")
    want = {side: {**USUAL[side], **k.get(side, {})} for side in USUAL}
    for side, w in want.items():
        if w["triangles"] > MOST[side].triangles or w["pixels"] > MOST[side].pixels or w["pixels"] & w["pixels"] - 1: stop(f"{name}, {side}: at most {MOST[side].triangles} triangles and {MOST[side].pixels} pixels (a power of two)")
    m = read(path); introduce(m, path); cut = cuts(e); m.p = tipped(m.p, k); m = faced(swept(stood(shorn(m, k.get("leave", []), cut), k, cut), k.get("loose", 2)))
    for t in m.mats: t.colour = t.colour * np.float32(k.get("light", 1))
    old = Body(m.p, m.f); lo, hi = m.p.min(0), m.p.max(0); floor = (cut["below"] - m.origin[1]) * scale_of(k) if "below" in cut else None; say(f"{name}: {len(m.f):,} triangles stand on the map, {hi[0] - lo[0]:.1f} x {hi[2] - lo[2]:.1f} m, {hi[1]:.1f} m high; the origin is {[round(float(v), 3) for v in m.origin]} of the file")
    p, f = simplify(m.p, m.f, FINE, floor=floor) if len(m.f) > FINE else (m.p, m.f.astype("i8")); a = areas(p, f)[0]; ok = visible(p, f); say(f"{len(f):,} triangles in between; {a[~ok].sum() / a.sum():.1%} of the surface nobody can see")
    if a[~ok].sum() > .03 * a.sum(): r = tidy(Thing(p=p, f=f[ok])); p, f = r.p, r.f.astype("i8")
    p, f, holes = closed(p, f, k.get("close", 4)); say(f"{holes} holes closed"); surface, sizes, views = areas(p, f)[0].sum(), {}, [m]; thin = slender(p, f, math.sqrt(surface / want["far"]["triangles"])); heavy = np.where(thin < .8, np.clip(4 / thin ** 2, 1, 400), 1)   # an error counts more where the body is thin, or finials and spires would go first
    sky = None
    if k.get("sky"):   # blue, brighter than any shadow, and on something thin: that was behind it when the photographs were taken
        c = screen(colour(m, np.arange(len(m.f)), np.full((len(m.f), 3), 1 / 3))).astype("i4"); blue = (c[:, 2] > c[:, 0] + 10) & (c[:, 2] >= c[:, 1]) & (c.sum(1) > 330) & (slender(m.p, m.f, math.sqrt(surface / want["far"]["triangles"])) < .8); sky = (blue, Body(m.p, m.f[~blue]), np.flatnonzero(~blue)); say(f"{int(blue.sum()):,} triangles on thin parts show the sky")
    for side, w in want.items():
        out, far = f"{TO}/{name}{'-far' if side == 'far' else ''}.glb", side == "far"; rims = 0
        if k.get("skirt"): q, g = simplify(p, f, w["triangles"], heavy, 3 if far else 1, floor, thin < .6); rims = len(skirted(q, g, k["skirt"])[1]) - len(g)
        q, g = simplify(p, f, w["triangles"] - rims, heavy, 3 if far else 1, floor, thin < .6); q = fit(q, g, old, floor); bare = len(g); q[:, 1] = np.maximum(q[:, 1], -np.inf if floor is None else floor); reach = max(.01, 2 * float(np.quantile(old.near(sample(q, g, 200_000))[0], .99)))
        if rims:
            q, g = skirted(q, g, k["skirt"])
            if len(g) > w["triangles"]: g = g[:w["triangles"]]
        v, i, uv, scraps = unfolded(q, g, w["pixels"], bare); img, cover, lost = bake(m, old, q[v], i, uv, normals(q, g), w["pixels"], 8 if far else 4, reach, bare, sky); b = io.BytesIO(); Image.fromarray(screen(spread(img, cover))).save(b, "WEBP", quality=w["quality"], method=6); c = e.get("credit", {})
        points, shape = write(out, name, q[v], i, uv, normals(q, g), b.getvalue(), ", ".join(str(c[x]) for x in ("title", "author", "url", "licence", "licenceUrl", "changes") if c.get(x))); sizes[side] = {"bytes": os.path.getsize(out), "triangles": len(g)}
        say(f"{out}: {sizes[side]['bytes']:,} bytes: {shape:,} for {len(g):,} triangles and {points:,} points, {len(b.getvalue()):,} for the picture of {w['pixels']} pixels"); print(f"         {scraps} scraps, {(cover > 0).mean():.0%} of the picture used, one pixel is {100 * math.sqrt(areas(q, g)[0].sum() / (cover > 0).sum()):.1f} cm; {lost:.1%} of the places were painted from the nearest surface"); views.append(measure(m, old, out, bare))
    compare(views, old, name); noted(name, **sizes, **({} if e.get("high") else {"high": round(float(hi[1]), 1)}))
def compare(views, old, name):   # the scan, near and far, one above the other
    os.makedirs(LOOK, exist_ok=True); R = np.linalg.norm(np.ptp(old.p, axis=0)) / 2; rows = []; size = np.ptp(old.p, axis=0) * 1.04
    for v in views:
        body = old if v is views[0] else Body(v.p, v.f); row = []
        for right, up in (axes(30, 14), axes(150, 14), axes(255, 30), SIDES["above"]): half = (np.abs(right) @ size / 2, np.abs(up) @ size / 2); row.append(screen(shot(v, body, right, up, old.mid, half, 620 / 2 / R)[0]))
        rows.append(row)
    h, w = max(a.shape[0] for r in rows for a in r), [a.shape[1] for a in rows[0]]; sheet = np.full((h * len(rows), sum(w), 3), 236, "u1")
    for y, r in enumerate(rows):
        x = 0
        for a in r: sheet[y * h + (h - a.shape[0]) // 2:][:a.shape[0], x:x + a.shape[1]] = a; x += a.shape[1]
    Image.fromarray(sheet).save(f"{LOOK}/{name}-made.png"); say(f"scan, near and far one above the other: {LOOK}/{name}-made.png")
def written(text, i):   # where the parts of the list or object that begins at i are written: [(name or number, from, to), ...], and where it ends
    skip = lambda i: re.compile(r"\s*").match(text, i).end(); read, parts, named = json.JSONDecoder().raw_decode, [], text[i] == "{"; i = skip(i + 1)
    while text[i] not in "]}":
        key = len(parts)
        if named: key, i = read(text, i); i = skip(skip(i) + 1)
        end = read(text, i)[1]; parts.append((key, i, end)); i = skip(end); i = skip(i + 1) if text[i] == "," else i
    return parts, i
def noted(name, **new):   # the numbers go into temples.json; not a letter of the rest changes
    text = open(BOOK, encoding="utf-8").read(); at = re.search(r"\S", text).start(); inner = [i for k, i, _ in written(text, at)[0] if k == "temples"]; at = inner[0] if inner else at
    i = next(i for k, i, j in written(text, at)[0] if name in (k, json.loads(text[i:j]).get("id"))); parts, end = written(text, i); show = lambda v: "{ " + json.dumps(v)[1:-1] + " }" if isinstance(v, dict) else json.dumps(v); there = {k for k, _, _ in parts}
    for k, i, j in reversed([*[(k, i, j) for k, i, j in parts if k in new], *[(k, parts[-1][2], parts[-1][2]) for k in new if k not in there]]): text = text[:i] + (show(new[k]) if i < j else f', "{k}": {show(new[k])}') + text[j:]
    json.loads(text)
    with open(BOOK, "w", encoding="utf-8") as o: o.write(text)
    say(f"{BOOK}: the sizes of {name}" + (f", and high {new['high']}" if "high" in new else ""))
def entries(js): js = js if isinstance(js, list) else js.get("temples", js); return {e["id"]: e for e in (js if isinstance(js, list) else [{"id": k, **v} for k, v in js.items() if isinstance(v, dict)])}

if __name__ == "__main__":
    a = argparse.ArgumentParser(prog="make-temples.py", description="Makes scans of temples small enough for the page. The top of this file explains it."); a.add_argument("do", choices=("look", "make")); a.add_argument("what", nargs="*", help="look: files or ids; make: ids")
    for name, usual in (("raw", "raw/temples"), ("to", "plugins/temples"), ("book", ""), ("houses", "web/buildings.bin")): a.add_argument("--" + name, default=usual)
    a = a.parse_args(); RAW, TO, HOUSES = a.raw.rstrip("/"), a.to.rstrip("/"), a.houses; BOOK, LOOK = a.book or TO + "/temples.json", RAW + "/look"; ENTRIES = entries(json.load(open(BOOK, encoding="utf-8"))) if os.path.exists(BOOK) else {}
    if a.do == "look":
        for w in a.what or stop("look at what? A file, or the id of a temple"): look(w)
    else:
        for w in a.what: w in ENTRIES or stop(f"{BOOK} has no \"{w}\""); scan_of(ENTRIES[w])[0] or stop(f"the scan of {w} is not in {RAW}/: {scan_of(ENTRIES[w])[1]}.glb or .zip")
        todo = a.what or [k for k, e in ENTRIES.items() if scan_of(e)[0]]
        if not todo: stop(f"no scan of {BOOK} is in {RAW}/")
        for w in todo: make(w)
        total = sum(os.path.getsize(f) for f in (f"{TO}/{k}{x}.glb" for k in ENTRIES for x in ("", "-far")) if os.path.exists(f)); say(f"all temples together: {total:,} bytes" + (f", more than the {ALL:,} that are allowed" if total > ALL else ""))
