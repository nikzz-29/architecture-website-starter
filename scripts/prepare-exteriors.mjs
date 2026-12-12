import { mkdir } from "node:fs/promises";
import sharp from "sharp";
import manifest from "../docs/assets-manifest.json" with { type: "json" };

await mkdir("public/media", { recursive: true });
for (const image of manifest.images) {
  if (!image.runtime?.startsWith("/media/house-")) continue;
  const source = sharp(`${manifest.root}/${image.file}`);
  const { width, height } = await source.metadata();
  if (width !== image.width || height !== image.height)
    throw new Error(`Unexpected dimensions for ${image.file}`);
  if (image.extract) source.extract(image.extract);
  await source.clone().webp({ quality: 91 }).toFile(`public${image.runtime}`);
  if (image.thumbnail)
    await source
      .clone()
      .resize(240, 192, { position: image.thumbnailPosition ?? "centre" })
      .webp({ quality: 84 })
      .toFile(`public${image.thumbnail}`);
}
