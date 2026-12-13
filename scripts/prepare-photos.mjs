import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile } from "node:fs/promises";
import { dirname } from "node:path";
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
    const hash = createHash("sha256")
      .update(await readFile(input))
      .digest("hex");
    if (hash !== image.sourceSha256)
      throw new Error(`Source mismatch for ${image.file}`);
    for (const [variant, pixels] of [
      [image.standard, 2560],
      [image.study, 1920],
    ]) {
      await mkdir(`public${dirname(variant)}`, { recursive: true });
      await source
        .clone()
        .resize({ width: pixels, withoutEnlargement: true })
        .jpeg({ quality: 94, chromaSubsampling: "4:4:4", mozjpeg: true })
        .toFile(`public${variant}`);
    }
    await copyFile(input, `public${image.runtime}`);
    if (image.thumbnail) {
      for (const density of [1, 2]) {
        const path =
          density === 1
            ? image.thumbnail
            : image.thumbnail.replace(".webp", "@2x.webp");
        const slice = Math.round(height * 0.75);
        const left = Math.round(((width - slice) * image.thumbnailFocus) / 100);
        await source
          .clone()
          .extract({ left, top: 0, width: slice, height })
          .resize(144 * density, 192 * density, { withoutEnlargement: true })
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
