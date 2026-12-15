import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { images, root } from "../../docs/assets-manifest.json";

test.use({
  javaScriptEnabled: true,
  reducedMotion: "no-preference",
  deviceScaleFactor: 2,
});

test("high-density frames and crops use originals with dedicated ribbon images", async ({
  page,
  request,
}) => {
  const legacy: string[] = [];
  page.on("request", (request) => {
    if (/\/media\/interior-\d+\.webp$/.test(request.url()))
      legacy.push(request.url());
  });
  await page.goto("/#interiors");
  const gallery = page.locator("#interiors");
  const main = gallery.locator('[aria-busy] img[aria-hidden="false"]');
  const thumbs = gallery.locator("[aria-pressed] img");
  await expect(thumbs).toHaveCount(6);
  for (const photo of images.filter((image) =>
    image.file.startsWith("interiors/"),
  )) {
    const url = new URL("/media/" + photo.file.split("/").pop(), page.url());
    expect(photo.runtime).toBe(url.pathname);
    const response = await request.get(url.href);
    expect(response.headers()["content-type"]).toContain("image/jpeg");
    expect(
      (await response.body()).equals(await readFile(root + "/" + photo.file)),
    ).toBe(true);
    const choice = gallery.locator(
      `[aria-pressed]:has(img[src$="${photo.thumbnail}"])`,
    );
    await choice.click();
    await expect(choice).toHaveAttribute("aria-pressed", "true");
    await expect(main).toHaveJSProperty("currentSrc", url.href);
    await expect(main).toHaveJSProperty("naturalWidth", photo.width);
    await expect(main).toHaveJSProperty("naturalHeight", photo.height);
    await expect(gallery.locator("dialog img")).toHaveAttribute(
      "src",
      url.pathname,
    );
    await expect(gallery.locator("aside div")).toHaveCSS(
      "background-image",
      `url("${url.href}")`,
    );
  }
  for (const thumb of await thumbs.all())
    expect(
      await thumb.evaluate(
        (e) => e instanceof HTMLImageElement && e.currentSrc,
      ),
    ).toMatch(/-small@2x\.webp$/);
  if ((page.viewportSize()?.width ?? 0) > 900) {
    await gallery.evaluate((e) =>
      scrollTo(
        0,
        scrollY +
          e.getBoundingClientRect().top +
          (e.clientHeight - innerHeight) / 2,
      ),
    );
    for (const image of await gallery.locator("[data-selected] span").all())
      await expect(image).toHaveCSS(
        "background-image",
        /^url\("[^"]+\/media\/delivery\/interior-\d-1920\.webp"\)$/,
      );
  }
  expect(legacy).toEqual([]);
});
