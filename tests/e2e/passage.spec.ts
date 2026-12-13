import { expect, test, type Locator } from "@playwright/test";

test.use({ javaScriptEnabled: true, reducedMotion: "no-preference" });

async function pose(section: Locator, progress: number) {
  return section.evaluate(async (host, p) => {
    const stage = host.firstElementChild;
    if (!stage) throw Error("Missing stage");
    const travel = host.clientHeight - stage.clientHeight;
    scrollTo(0, scrollY + host.getBoundingClientRect().top + travel * p);
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    );
    const photo = stage.querySelector("img");
    if (!photo) throw Error("Missing photograph");
    return {
      travel,
      top: stage.getBoundingClientRect().top,
      width: photo.getBoundingClientRect().width,
      mask: getComputedStyle(
        stage.querySelector("[data-landscape=roof]") ??
          stage.querySelector("aside,figure") ??
          stage,
      ).clipPath,
    };
  }, progress);
}

test("the interior ribbon reaches both edges after resizing and leaves selection independent", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#interiors");
  await page.evaluate(() => document.fonts.ready);
  const room = page.locator("#interiors");
  const ribbon = room.locator("[data-selected]");
  await expect(ribbon).toHaveCount(6);
  for (const width of [1440, 1080]) {
    await page.setViewportSize({ width, height: 900 });
    const start = await pose(room, 0.31);
    expect(start.travel).toBeGreaterThan(2400);
    expect(start.top).toBe(0);
    await expect(ribbon.first()).toBeInViewport({ ratio: 1 });
    const left = await ribbon
      .first()
      .evaluate((e) => e.getBoundingClientRect().left);
    await pose(room, 0.65);
    await expect(ribbon.last()).toBeInViewport({ ratio: 1 });
    expect(
      await ribbon
        .last()
        .evaluate((e) => innerWidth - e.getBoundingClientRect().right),
    ).toBeCloseTo(left, 0);
    await ribbon.last().click();
    await expect(room.locator("[aria-pressed=true]")).toHaveAccessibleName(
      "First light",
    );
    await pose(room, 1);
    await expect(room.getByText(/diagonal shadow/)).toBeInViewport();
    expect(await pose(room, 0.31)).toEqual(start);
    await expect(room.locator("h3")).toHaveText("First light");
  }
});

test("landscape reframes all three photographs reversibly and drops its pin under reduced motion", async ({
  page,
}) => {
  await page.goto("/#garden");
  await page.evaluate(() => document.fonts.ready);
  const garden = page.locator("#garden");
  const start = await pose(garden, 0);
  if ((page.viewportSize()?.width ?? 0) > 900) {
    expect(start.travel).toBeGreaterThanOrEqual(
      (page.viewportSize()?.height ?? 0) * 3.8 - 1,
    );
    const mid = await pose(garden, 0.5);
    expect(Math.abs(mid.top)).toBeLessThan(1);
    const end = await pose(garden, 1);
    expect(end.width).toBeLessThan(start.width);
    expect(end.mask).not.toBe(start.mask);
    expect(await pose(garden, 0.5)).toEqual(mid);
  } else {
    expect(start.travel).toBe(0);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(garden.locator("[data-landscape=canopy]")).toBeInViewport();
  await expect(garden.locator("figure")).toHaveCount(3);
  expect((await pose(garden, 0)).travel).toBe(0);
  expect(
    await garden.evaluate((e) => e.getAnimations({ subtree: true }).length),
  ).toBe(0);
});
