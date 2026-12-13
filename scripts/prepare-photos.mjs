import { copyFile, mkdir } from "node:fs/promises";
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
  const input = `${manifest.root}/${image.file}`;
  const source = sharp(input);
  const { width, height } = await source.metadata();
  if (width !== image.width || height !== image.height)
    throw new Error(`Unexpected dimensions for ${image.file}`);
  if (collection === "interiors") {
    if (
      image.extract ||
      !image.file.endsWith(".jpg") ||
      !image.runtime.endsWith(".jpg")
    )
      throw new Error(`Expected an uncropped JPEG for ${image.file}`);
    await copyFile(input, `public${image.runtime}`);
    if (image.thumbnail) {
      for (const density of [1, 2]) {
        const path =
          density === 1
            ? image.thumbnail
            : image.thumbnail.replace(".webp", "@2x.webp");
        await source
          .clone()
          .resize(144 * density, 192 * density, {
            withoutEnlargement: true,
            position: image.thumbnailPosition ?? "centre",
          })
          .webp({ quality: 92, smartSubsample: true })
          .toFile(`public${path}`);
      }
    }
    continue;
  }
  if (image.extract) source.extract(image.extract);
  await source.clone().webp({ quality: 91 }).toFile(`public${image.runtime}`);
  if (image.thumbnail)
    await source
      .clone()
      .resize(240, 192, {
        position: image.thumbnailPosition ?? "centre",
      })
      .webp({ quality: 84 })
      .toFile(`public${image.thumbnail}`);
}
