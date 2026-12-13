import { expect, test } from "vitest";
import { images, archives } from "../../docs/assets-manifest.json";

test("the approved cover has a file-specific permission record", () => {
  expect(
    images.filter((image) => image.permissionRow === image.file),
  ).toMatchObject([{ file: "exteriors/hero.png", width: 1672, height: 941 }]);
});

test("image crops have consistent source geometry and exclude saved pages", () => {
  expect(new Set(images.map((image) => image.file)).size).toBe(images.length);
  for (const image of images) {
    expect(image.file).toMatch(
      /^(exteriors|interiors|landscape|plans)\/[\w-]+\.(jpg|png)$/,
    );
    expect(image.ratio).toBeCloseTo(image.width / image.height, 4);
    expect(image.crop.trim()).not.toBe("");
  }
  for (const archive of archives) expect(archive.runtime).toBeNull();
});
