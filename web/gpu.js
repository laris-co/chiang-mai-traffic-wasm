// Which renderer draws the map: three's WebGLRenderer, or three's WebGPU renderer when the page is opened with
// ?gpu=webgpu and the browser really has WebGPU. The WebGPU code is in webgpu.js, a chunk of its own (the import()
// below; the build uses --splitting), so a visitor who does not ask for it never downloads it.
// Returns { renderer, draw(scene, camera), gpu: "webgl" | "webgpu", gpuWhy: "" or why WebGPU was asked for and not used }.
import { WebGLRenderer } from "three";

const within = (p, ms, what) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error(what + " did not answer in " + ms / 1000 + " s")), ms))]);

export async function makeRenderer(canvas, want, onError = () => {}) {
  let why = "";
  if (want === "webgpu") {
    try {
      if (!navigator.gpu) throw new Error("this browser has no WebGPU");
      if (!(await within(navigator.gpu.requestAdapter(), 8000, "WebGPU adapter"))) throw new Error("WebGPU gave no adapter");
      const { startWebGPU } = await import("./webgpu.js");
      const started = await startWebGPU(canvas, true, onError, (p) => within(p, 8000, "WebGPU device"));
      return { ...started, gpu: "webgpu", gpuWhy: "" };
    } catch (e) {
      why = String((e && e.message) || e);
      const clean = canvas.cloneNode(false); canvas.replaceWith(clean); canvas = clean;   // the first canvas may already belong to WebGPU: WebGL gets a fresh one
    }
  }
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  return { renderer, draw: (scene, camera) => renderer.render(scene, camera), gpu: "webgl", gpuWhy: why };
}
