// The WebGPU side of gpu.js. A file of its own: the build (--splitting) puts it and three's WebGPU code in one chunk
// that only gpu.js asks for, and only on ?gpu=webgpu.
// It leans on two inner parts of three 0.188.0 (_getFallback and _onDeviceLost, read in build/three.webgpu.js), so
// package.json asks for exactly that version: read them again before moving to a newer three.
import { WebGPURenderer, DirectRenderPipeline } from "three/webgpu";
import { Fn, output, vec4, mix, select, reference, renderGroup, rangeFogFactor, sRGBTransferOETF as toSRGB, sRGBTransferEOTF as toLinear } from "three/tsl";

// Fog the WebGL way: mixed into the finished sRGB colour. three's own fog node mixes in linear light, before the
// conversion, and far dark things (roads, cars) come out paler than in the WebGL picture.
const fogLikeWebGL = (fog) => {
  const of = (name, type) => reference(name, type, fog).setGroup(renderGroup);
  return Fn(() => {
    const k = rangeFogFactor(of("near", "float"), of("far", "float")).toVar();
    return vec4(select(k.greaterThan(0), toLinear(mix(toSRGB(output.rgb), toSRGB(of("color", "color")), k)), output.rgb), output.a);
  })();
};

// Starts three's WebGPU renderer on the canvas, or throws. `ready` puts a time limit on the device request.
export async function startWebGPU(canvas, antialias, onError, ready) {
  const r = new WebGPURenderer({ canvas, antialias });
  r._getFallback = null;   // three would start its own WebGL2 backend when WebGPU does not come up: not wanted, gpu.js goes to WebGLRenderer instead
  try {
    await ready(r.init());
    if (r.backend.isWebGPUBackend !== true) throw new Error("three.js did not start its WebGPU backend");
  } catch (e) { r.dispose().catch(() => {}); throw e; }
  r.onError = (e) => { console.error("WebGPU", e.type, e.message); onError("WebGPU " + e.type + ": " + e.message); };
  r.onDeviceLost = (e) => { r._onDeviceLost(e); onError("WebGPU device lost: " + e.message); };
  const direct = new DirectRenderPipeline(r);   // writes sRGB straight from each material, as WebGLRenderer does, so the see-through layers blend to the same colours
  const draw = (scene, camera) => { if (scene.fog && !scene.fogNode) scene.fogNode = fogLikeWebGL(scene.fog); direct.render(scene, camera); };
  return { renderer: r, draw };
}
