import sharp from "sharp";
import { expect, test } from "vitest";
import { images } from "../../docs/assets-manifest.json";

test("the foreground follows the three roof heights at source resolution", async () => {
  const cover = images.find((image) => image.file === "exteriors/hero.png");
  if (!cover?.runtime || !cover.mask)
    throw new Error("Missing cover media paths");
  const image = await sharp(`public${cover.runtime}`).metadata();
  const { data, info } = await sharp(`public${cover.mask}`)
    .extractChannel("alpha")
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (const layer of [image, info]) {
    expect(layer.width).toBe(cover.width);
    expect(layer.height).toBe(cover.height);
  }
  for (const [x, y] of [
    [400, 231],
    [800, 204],
    [1140, 278],
  ] as const) {
    expect(data[(y - 2) * info.width + x]).toBe(0);
    expect(data[y * info.width + x]).toBe(255);
  }
});
