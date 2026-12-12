import { useEffect, type RefObject } from "react";
import { refraction } from "../graphics/refraction";

export function usePhotoMotion(
  ref: RefObject<HTMLElement | null>,
  id: string,
  mode: "lens" | "pan",
) {
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const image = host.querySelector<HTMLImageElement>(
      'img[aria-hidden="false"]',
    );
    if (!image) return;
    const media = matchMedia(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    const events = new AbortController(),
      options = { signal: events.signal, passive: true };
    let surface: ReturnType<typeof refraction>,
      attempted = false;
    let frame = 0,
      last = 0,
      stamp = 0,
      x = 0,
      y = 0,
      vx = 0,
      vy = 0,
      tx = 0,
      ty = 0;
    function reset() {
      cancelAnimationFrame(frame);
      surface?.dispose();
      surface = undefined;
      attempted = false;
      frame = last = stamp = vx = vy = tx = ty = 0;
      image?.style.removeProperty("translate");
      image?.style.removeProperty("scale");
    }
    function tick(t: number) {
      const dt = last ? Math.max(1, t - last) : 16;
      last = t;
      const blend = 1 - Math.exp(-dt / 82);
      vx += (tx - vx) * blend;
      vy += (ty - vy) * blend;
      const falloff = Math.exp(-dt / 120);
      tx *= falloff;
      ty *= falloff;
      frame = 0;
      if (Math.hypot(vx, vy) < 0.004 && Math.hypot(tx, ty) < 0.004)
        vx = vy = tx = ty = last = 0;
      if (surface) surface.draw(x, y, vx, vy);
      else if (image) {
        image.style.translate =
          vx || vy ? -vx * 1.35 + "% " + -vy * 1.35 + "%" : "";
        image.style.scale =
          vx || vy ? String(1 + 0.036 * Math.hypot(vx, vy)) : "";
      }
      if (vx || vy) frame = requestAnimationFrame(tick);
    }
    host.addEventListener(
      "pointermove",
      (e) => {
        if (
          !media.matches ||
          e.pointerType !== "mouse" ||
          !image.naturalWidth ||
          host.querySelector("[data-forward]")
        )
          return;
        const rect = host.getBoundingClientRect();
        const nx = e.clientX - rect.left,
          ny = e.clientY - rect.top;
        const delta = Math.max(8, e.timeStamp - stamp);
        const dx = nx - x,
          dy = ny - y;
        x = nx;
        y = ny;
        stamp = e.timeStamp;
        if (delta > 200 || (!dx && !dy)) return;
        if (!attempted && mode === "lens") {
          attempted = true;
          surface = refraction(host, image);
        }
        const speed = Math.max(delta * 1.5, Math.hypot(dx, dy));
        tx = dx / speed;
        ty = dy / speed;
        if (!frame) frame = requestAnimationFrame(tick);
      },
      options,
    );
    media.addEventListener("change", reset, options);
    document.addEventListener("visibilitychange", reset, options);
    const resize = new ResizeObserver(reset);
    resize.observe(host);
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) reset();
    });
    visibility.observe(host);
    return () => {
      events.abort();
      visibility.disconnect();
      resize.disconnect();
      reset();
    };
  }, [ref, id, mode]);
}
