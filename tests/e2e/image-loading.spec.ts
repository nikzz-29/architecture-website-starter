import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: true, reducedMotion: "no-preference" });

test("cover load defers interior photography until its chapter approaches", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  expect(
    requests.filter((url) => /\/media\/(?:delivery\/)?interior-/.test(url)),
  ).toEqual([]);
  await expect(page.locator("link[rel=preload][as=image]")).toHaveAttribute(
    "href",
    "/media/cover.webp",
  );
  await page
    .locator("#interiors")
    .evaluate((element) =>
      window.scrollBy(0, element.getBoundingClientRect().top),
    );
  const image = page.locator("#interiors [aria-busy] img[aria-hidden=false]");
  await expect(image).toBeVisible();
  await expect
    .poll(() =>
      image.evaluate(
        (element) =>
          element instanceof HTMLImageElement &&
          element.complete &&
          element.naturalWidth > 0,
      ),
    )
    .toBe(true);
});
