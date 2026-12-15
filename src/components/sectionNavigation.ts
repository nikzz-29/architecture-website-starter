export function sectionNavigation(
  sections: readonly (HTMLElement | null)[],
  motion: MediaQueryList,
) {
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  const root = document.documentElement;
  let frame = 0;
  let destination: HTMLElement | undefined;

  function stop() {
    if (!destination) return;
    cancelAnimationFrame(frame);
    destination = undefined;
    delete root.dataset.navigating;
    document.dispatchEvent(new Event("sectionnavigationend"));
  }

  function arrive() {
    const section = destination;
    stop();
    if (!section) return;
    const temporary = !section.hasAttribute("tabindex");
    if (temporary) section.tabIndex = -1;
    section.focus({ preventScroll: true });
    if (temporary) section.removeAttribute("tabindex");
  }

  function navigate(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.shiftKey ||
      !(event.target instanceof Element)
    )
      return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.target || link.hasAttribute("download")) return;
    const section = sections.find((item) => item?.id === link.hash.slice(1));
    if (!section || motion.matches) return;
    event.preventDefault();
    stop();
    const start = scrollY;
    const margin = parseFloat(getComputedStyle(section).scrollMarginTop);
    const end = Math.max(
      0,
      Math.min(
        root.scrollHeight - innerHeight,
        start + section.getBoundingClientRect().top - margin,
      ),
    );
    const distance = end - start;
    const screens = Math.abs(distance) / innerHeight;
    const duration = Math.min(1800, 480 + 260 * Math.sqrt(screens));
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    destination = section;
    if (Math.abs(distance) < 1) return arrive();
    root.dataset.navigating = section.id;
    let last = performance.now();
    let elapsed = 0;
    function advance(now: number) {
      elapsed += Math.max(0, Math.min(now - last, 40));
      last = now;
      const t = Math.min(1, elapsed / duration);
      window.scrollTo(0, start + distance * t * t * (3 - 2 * t));
      if (t === 1) arrive();
      else frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
  }

  document.addEventListener("click", navigate, { signal: events.signal });
  for (const type of [
    "wheel",
    "touchstart",
    "pointerdown",
    "popstate",
    "hashchange",
    "resize",
    "pagehide",
  ]) {
    window.addEventListener(type, stop, options);
  }
  motion.addEventListener("change", stop, options);
  window.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Tab") arrive();
      else if (
        [
          "Escape",
          " ",
          "PageDown",
          "PageUp",
          "Home",
          "End",
          "ArrowUp",
          "ArrowDown",
        ].includes(event.key)
      )
        stop();
    },
    options,
  );
  return () => {
    events.abort();
    stop();
  };
}
