import { mkdir } from "node:fs/promises";
import sharp from "sharp";
import manifest from "../docs/assets-manifest.json" with { type: "json" };

const collection = process.argv[2];
if (collection !== "interiors" && collection !== "exteriors") {
  throw new Error("Choose interiors or exteriors.");
}

await mkdir("public/media", { recursive: true });
for (const image of manifest.images) {
  if (!image.runtime || image.mask || !image.file.startsWith(`${collection}/`))
    continue;
  const source = sharp(`${manifest.root}/${image.file}`);
  const { width, height } = await source.metadata();
  if (width !== image.width || height !== image.height)
    throw new Error(`Unexpected dimensions for ${image.file}`);
  if (image.extract) source.extract(image.extract);
  await source.clone().webp({ quality: 91 }).toFile(`public${image.runtime}`);
  if (image.thumbnail)
    await source
      .clone()
      .resize(collection === "interiors" ? 144 : 240, 192, {
        position: image.thumbnailPosition ?? "centre",
      })
      .webp({ quality: 84 })
      .toFile(`public${image.thumbnail}`);
}
