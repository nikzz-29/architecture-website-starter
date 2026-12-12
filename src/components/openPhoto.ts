export function openPhoto(
  viewer: HTMLDialogElement | null,
  source: HTMLElement | null,
) {
  if (!viewer) return;
  viewer.showModal();
  const image = source?.querySelector('img[aria-hidden="false"]');
  const full = viewer.querySelector("img");
  if (
    !(image instanceof HTMLImageElement) ||
    !full ||
    !image.naturalWidth ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const box = image.getBoundingClientRect();
  const { clientWidth: w, clientHeight: h } = viewer;
  const [x = 0.5, y = 0.5] = getComputedStyle(image)
    .objectPosition.split(" ")
    .map((n) => parseFloat(n) / 100);
  const fit = Math.min(w / image.naturalWidth, h / image.naturalHeight);
  const cover = Math.max(
    box.width / image.naturalWidth,
    box.height / image.naturalHeight,
  );
  const dx =
    box.x + box.width * x + image.naturalWidth * cover * (0.5 - x) - w / 2;
  const dy =
    box.y + box.height * y + image.naturalHeight * cover * (0.5 - y) - h / 2;
  const timing = { duration: 680, easing: "cubic-bezier(.22,.72,.16,1)" };
  full.animate(
    [
      {
        transform:
          "translate(" + dx + "px," + dy + "px) scale(" + cover / fit + ")",
      },
      { transform: "none" },
    ],
    timing,
  );
  const left = Math.max(0, box.left);
  viewer.animate(
    [
      {
        clipPath:
          "inset(" +
          Math.max(0, box.top) +
          "px " +
          Math.max(0, w - box.right) +
          "px " +
          Math.max(0, h - box.bottom) +
          "px " +
          left +
          "px round 12px)",
      },
      { clipPath: "inset(0 round 0px)" },
    ],
    timing,
  );
}
