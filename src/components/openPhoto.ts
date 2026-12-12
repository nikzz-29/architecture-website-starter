export function openPhoto(
  viewer: HTMLDialogElement | null,
  source: HTMLElement | null,
) {
  if (!viewer) return;
  viewer.style.removeProperty("--photo-from");
  viewer.style.removeProperty("--frame-from");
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
  const edges = [box.top, w - box.right, h - box.bottom, box.left]
    .map((value) => Math.max(0, value) + "px")
    .join(" ");
  viewer.style.setProperty("--frame-from", `inset(${edges} round 12px)`);
  viewer.style.setProperty(
    "--photo-from",
    `translate(${dx}px,${dy}px) scale(${cover / fit})`,
  );
}
