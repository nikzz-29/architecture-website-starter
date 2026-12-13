import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: true, reducedMotion: "no-preference" });

test("wheel progress settles onto the same frames in both directions", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const opening = page.locator("section[aria-labelledby=title]");
  const atlas = page.locator("#facades");
  const openingTravel = await page
    .locator("#reading")
    .evaluate((e) => e.getBoundingClientRect().top + scrollY);
  expect(openingTravel).toBeGreaterThanOrEqual(
    (page.viewportSize()?.height ?? 0) * 4 - 1,
  );
  const atlasTravel = await atlas.evaluate(
    (e) => e.clientHeight - (e.firstElementChild?.clientHeight ?? 0),
  );
  const positions = [openingTravel * 0.31, openingTravel * 0.6];
  if (atlasTravel)
    positions.push(
      (await atlas.evaluate((e) => scrollY + e.getBoundingClientRect().top)) +
        atlasTravel * 0.31,
    );
  for (const position of positions) {
    const y = Math.round(position);
    await page.evaluate((y) => scrollTo(0, y), y);
    const sample = () =>
      opening.evaluate((e) => [
        getComputedStyle(e).clipPath,
        document.querySelector("#reading figure")?.getBoundingClientRect().left,
        document.querySelector("#facades [aria-busy]")?.clientWidth,
      ]);
    await page.waitForTimeout(600);
    const start = await sample();
    await page.mouse.wheel(0, 120);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(y + 120);
    await page.waitForTimeout(600);
    expect(await sample()).not.toEqual(start);
    await page.mouse.wheel(0, -120);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(y);
    await expect.poll(sample).toEqual(start);
  }
});

test("changing motion during the editorial keeps the reading in view", async ({
  page,
}) => {
  await page.goto("/");
  const reading = page.locator("#reading");
  await reading.evaluate((e) =>
    scrollTo(0, (scrollY + e.getBoundingClientRect().top) * 0.83),
  );
  await page.waitForTimeout(180);
  await page.mouse.wheel(0, 90);
  await page.waitForTimeout(100);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(reading.getByRole("heading")).toBeInViewport();
  await expect(page.locator("section[aria-labelledby=title]")).toHaveCSS(
    "clip-path",
    "none",
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(reading.getByRole("heading")).toBeInViewport();
});
