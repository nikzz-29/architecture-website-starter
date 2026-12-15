import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import manifest from "../docs/assets-manifest.json" with { type: "json" };

const delivery = {};
await mkdir("public/media/delivery", { recursive: true });
for (const image of manifest.images.filter(
  (i) => i.file.startsWith("interiors/") || i.file.startsWith("landscape/"),
)) {
  if (!image.runtime) continue;
  const name = image.file.split("/").pop().replace(".jpg", "");
  const input = manifest.root + "/" + image.file;
  const widths = (
    image.file.startsWith("interiors/")
      ? [1920, 2560]
      : [960, 1440, 1920, 2560, 3840]
  )
    .filter((w, i, a) => w <= image.width && a.indexOf(w) === i)
    .sort((a, b) => a - b);
  delivery[name] = [];
  for (const width of widths) {
    const path = `/media/delivery/${name}-${width}.webp`;
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 95, effort: 5, smartSubsample: true })
      .toFile("public" + path);
    delivery[name].push({ width, path });
  }
}
manifest.delivery = {
  format: "webp",
  quality: 95,
  source: "Authorized originals, resized without enlargement",
  images: delivery,
};
await writeFile(
  "docs/assets-manifest.json",
  JSON.stringify(manifest, null, 2) + "\n",
);
