import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: true, reducedMotion: "no-preference" });

test("gallery keeps its reading position across reflow and rotation", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("[data-language] button").last().click();
  const gallery = page.locator("#interiors");
  await gallery.evaluate((el) =>
    window.scrollBy(
      0,
      el.getBoundingClientRect().top +
        (el.getBoundingClientRect().height - innerHeight) / 2,
    ),
  );
  await expect(
    page.locator('nav a[href="#interiors"]').first(),
  ).toHaveAttribute("aria-current", "location");
  const error = () =>
    gallery.evaluate((el) =>
      Math.abs(
        el.getBoundingClientRect().top +
          (el.getBoundingClientRect().height - innerHeight) / 2,
      ),
    );
  await expect.poll(error).toBeLessThan(3);
  for (const [width, height] of [
    [1280, 720],
    [768, 1024],
    [390, 844],
    [740, 360],
    [390, 844],
  ] as const) {
    await page.setViewportSize({ width, height });
    await expect.poll(error).toBeLessThan(3);
    const header = await gallery.locator("header").boundingBox();
    const nav = await page.locator("nav").boundingBox();
    if (!header || !nav) throw Error("Missing gallery navigation");
    expect(
      header.y >= nav.y + nav.height || header.x + header.width <= nav.x,
    ).toBe(true);
  }
});
