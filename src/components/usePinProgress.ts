import { useEffect, useRef } from "react";

export function usePinProgress<T extends HTMLElement>(scrubSeconds: number) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const host = ref.current;
    const stage = host?.firstElementChild;
    if (!host || !stage || !CSS.percent || typeof CSSUnitValue === "undefined")
      return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let previous = scrollY;
    let lag = 0;
    let stamp = 0;
    let frame = 0;
    let travel = 0;
    let top = 0;
    let span = 0;

    const layers = new Map<Animation, CSSUnitValue>();
    function shift() {
      if (!host) return;
      if (!layers.size) {
        for (const animation of host.getAnimations({ subtree: true })) {
          const effect = animation.effect;
          const start = animation.startTime;
          if (
            !(start instanceof CSSUnitValue) ||
            start.unit !== "percent" ||
            !(effect instanceof KeyframeEffect) ||
            !effect.target ||
            effect.target.hasAttribute("data-pin-lock") ||
            !getComputedStyle(effect.target).animationRangeStart.startsWith(
              "contain",
            )
          )
            continue;
          layers.set(animation, start);
        }
      }
      const offset = (100 * lag) / span;
      for (const [animation, start] of layers)
        animation.startTime = CSS.percent(start.value + offset);
    }
    function clear() {
      cancelAnimationFrame(frame);
      frame = lag = stamp = 0;
      previous = scrollY;
      for (const animation of layers.keys()) {
        if (animation.playState !== "idle") {
          animation.startTime = null;
          animation.play();
        }
      }
      layers.clear();
    }

    function measure() {
      clear();
      if (!host || !stage) return;
      top = host.getBoundingClientRect().top + previous;
      span = host.offsetHeight + innerHeight;
      travel =
        !motion.matches && getComputedStyle(stage).position === "sticky"
          ? host.offsetHeight - stage.clientHeight
          : 0;
    }

    function advance(now: number) {
      frame = 0;
      if (!host || travel <= 0 || motion.matches) return clear();
      const y = scrollY;
      const position = y - top;
      const delta = y - previous;
      previous = y;
      if (
        position <= 0 ||
        position >= travel ||
        Math.abs(delta) > innerHeight * 0.3
      ) {
        if (lag) clear();
        return;
      }
      const elapsed = stamp ? Math.max(0, now - stamp) : 16;
      stamp = now;
      const limit = Math.min(innerHeight * 0.19, position, travel - position);
      const decay = Math.exp(
        (-elapsed * Math.log(100)) / (1000 * scrubSeconds),
      );
      lag = Math.max(-limit, Math.min(limit, (lag + delta) * decay));
      if (Math.abs(lag) < 1) return clear();
      shift();
      frame = requestAnimationFrame(advance);
    }

    function scroll() {
      if (document.documentElement.dataset.navigating) {
        if (frame || lag) clear();
        previous = scrollY;
        return;
      }
      if (travel && !frame) frame = requestAnimationFrame(advance);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(document.documentElement);
    observer.observe(host);
    observer.observe(stage);
    motion.addEventListener("change", measure);
    window.addEventListener("scroll", scroll, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", measure);
      window.removeEventListener("scroll", scroll);
      clear();
    };
  }, [scrubSeconds]);
  return ref;
}
