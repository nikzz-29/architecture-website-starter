import { WebGLRenderer } from "three";
import { frameTime, Quality, sample, stroke } from "./controls";
import type { pavilion } from "./pavilion";
import { simulation } from "./simulation";

export function mount(
  canvas: HTMLCanvasElement,
  model: ReturnType<typeof pavilion>,
) {
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
  });
  if (!context) return;
  if (!context.getExtension("EXT_color_buffer_float")) {
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return;
  }
  const renderer = new WebGLRenderer({ canvas, context });
  renderer.setClearColor(0, 0);
  const gl = context;
  const framing = canvas.closest("[data-framing]");
  let cameraFrame = 0;
  let followUntil = 0;
  let angleProgress = -1;
  let framingEffect: AnimationEffect | null | undefined;
  function compose() {
    const next = Math.min(
      0.75,
      framingEffect?.getComputedTiming().progress ?? 0.75,
    );
    if (angleProgress === next) return false;
    sim?.frame(next);
    angleProgress = next;
    return true;
  }
  function follow(time: number) {
    cameraFrame = 0;
    if (!active() || !sim) return;
    if (!frame && compose()) sim.draw();
    if (time < followUntil) cameraFrame = requestAnimationFrame(follow);
  }
  function scroll() {
    if (!active() || !framingEffect) return;
    followUntil = performance.now() + 500;
    if (!cameraFrame) cameraFrame = requestAnimationFrame(follow);
  }
  let shaderError = false;
  renderer.debug.onShaderError = () => {
    shaderError = true;
  };
  const quality = new Quality();
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  let sim: ReturnType<typeof simulation> | undefined;
  let preparing = false;
  let firstFrame: WebGLSync | null = null;
  let readyFrame = 0;
  let frame = 0,
    last = 0,
    remaining = 0,
    visible = false,
    disposed = false;
  let previous: ReturnType<typeof sample>, latest: ReturnType<typeof sample>;
  function reset() {
    previous = latest = undefined;
  }
  function cancelPresentation() {
    cancelAnimationFrame(readyFrame);
    readyFrame = 0;
    if (firstFrame) gl.deleteSync(firstFrame);
    firstFrame = null;
  }
  function present() {
    readyFrame = 0;
    if (!firstFrame) return;
    const status = gl.clientWaitSync(firstFrame, 0, 0);
    if (status === gl.TIMEOUT_EXPIRED) {
      readyFrame = requestAnimationFrame(present);
      return;
    }
    cancelPresentation();
    if (status === gl.WAIT_FAILED || gl.getError() !== gl.NO_ERROR) {
      dispose();
      return;
    }
    canvas.dataset.quality = quality.low ? "low" : "medium";
  }
  function pause() {
    cancelPresentation();
    reset();
    cancelAnimationFrame(cameraFrame);
    cameraFrame = 0;
    cancelAnimationFrame(frame);
    frame = last = remaining = 0;
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    pause();
    delete canvas.dataset.quality;
    events.abort();
    resize.disconnect();
    observer.disconnect();
    sim?.dispose();
    renderer.dispose();
    if (!gl.isContextLost()) renderer.forceContextLoss();
  }
  function active() {
    return visible && !document.hidden && !disposed && !preparing;
  }
  function renderWidth() {
    return Math.min(
      quality.low ? 1280 : 2560,
      Math.round(
        quality.low
          ? canvas.clientWidth
          : canvas.clientWidth * Math.max(1.5, Math.min(devicePixelRatio, 2)),
      ),
    );
  }
  function resizeSurface() {
    if (!active() || !sim) return;
    if (
      canvas.width !== renderWidth() ||
      framingEffect !== framing?.getAnimations()[0]?.effect
    )
      refresh();
  }
  function refresh() {
    pause();
    if (!active()) return;
    try {
      angleProgress = -1;
      framingEffect = framing?.getAnimations()[0]?.effect;
      if (!sim) {
        sim = simulation(renderer, model, quality.low);
        preparing = true;
        void sim.prepare().then(() => {
          preparing = false;
          if (active()) readyFrame = requestAnimationFrame(refresh);
        }, dispose);
        return;
      }
      const width = renderWidth();
      renderer.setSize(width, Math.round(width / 2), false);
      sim.clear();
      compose();
      sim.step(1 / 60);
      sim.draw();
      if (shaderError || gl.isContextLost()) {
        dispose();
        return;
      }
      if (canvas.dataset.quality) {
        canvas.dataset.quality = quality.low ? "low" : "medium";
        return;
      }
      firstFrame = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!firstFrame) {
        dispose();
        return;
      }
      gl.flush();
      readyFrame = requestAnimationFrame(present);
    } catch {
      dispose();
    }
  }
  function tick(time: number) {
    frame = 0;
    if (!active() || !sim) return;
    const ms = last ? time - last : 1000 / 60;
    last = time;
    const move = previous && latest ? stroke(previous, latest) : undefined;
    previous = latest;
    if (move) remaining = 2;
    if (remaining <= 0) {
      last = 0;
      return;
    }
    compose();
    const dt = frameTime(ms);
    const steps = dt > 1 / 48 ? 2 : 1;
    for (let i = 0; i < steps; i++) sim.step(dt / steps, move);
    remaining -= dt;
    if (remaining <= 0) sim.clear();
    sim.draw();
    if (quality.measure(ms)) {
      sim.dispose();
      sim = undefined;
      refresh();
      return;
    }
    if (remaining > 0) frame = requestAnimationFrame(tick);
    else last = 0;
  }
  function pointer(event: PointerEvent) {
    if (!active() || !event.isPrimary) return;
    latest = sample(event, canvas.getBoundingClientRect());
    if (!latest || !previous) {
      previous = latest;
      return;
    }
    if (!frame) frame = requestAnimationFrame(tick);
  }
  const resize = new ResizeObserver(resizeSurface);
  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    refresh();
  });
  resize.observe(canvas);
  observer.observe(canvas);
  canvas.addEventListener("pointermove", pointer, options);
  canvas.addEventListener("pointerdown", pointer, options);
  canvas.addEventListener("pointerenter", pointer, options);
  canvas.addEventListener("pointercancel", reset, options);
  canvas.addEventListener("pointerleave", reset, options);
  canvas.addEventListener("pointerup", reset, options);
  canvas.addEventListener("webglcontextlost", dispose, options);
  document.addEventListener("visibilitychange", refresh, options);
  window.addEventListener("scroll", scroll, options);
  window.addEventListener("resize", resizeSurface, options);
  return dispose;
}
