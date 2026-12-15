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
        stage.querySelector("[data-landscape=roof] > div") ??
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
    const sequence = [0, 0.15, 0.35, 0.52, 0.72, 0.86, 1];
    const poses = new Map<number, Awaited<ReturnType<typeof pose>>>();
    for (const progress of sequence) {
      const current = await pose(garden, progress);
      expect(Math.abs(current.top)).toBeLessThan(1);
      const captions = garden.locator("figcaption");
      await expect(captions).toHaveCount(3);
      for (const caption of await captions.all()) {
        await expect(caption).toBeInViewport({ ratio: 0.99 });
        expect(
          await caption.evaluate((element) => {
            const box = element.getBoundingClientRect();
            const top = document.elementFromPoint(
              (box.left + box.right) / 2,
              (box.top + box.bottom) / 2,
            );
            return element.contains(top);
          }),
        ).toBe(true);
      }
      poses.set(progress, current);
    }
    const end = poses.get(1);
    expect(end?.width).toBeLessThan(start.width);
    expect(end?.mask).not.toBe(start.mask);
    expect(
      new Set([...poses.values()].map(({ width }) => width)).size,
    ).toBeGreaterThan(5);
    for (const [progress, expected] of [...poses.entries()].reverse()) {
      expect(await pose(garden, progress)).toEqual(expected);
    }
    const viewport = page.viewportSize();
    await page.setViewportSize({ width: 902, height: 650 });
    expect((await pose(garden, 0.5)).travel).toBeGreaterThan(2400);
    for (const caption of await garden.locator("figcaption").all()) {
      expect(
        await caption.evaluate((element) => {
          const note = element.querySelector("p");
          return (
            !!note &&
            note.getBoundingClientRect().bottom <=
              element.getBoundingClientRect().bottom
          );
        }),
      ).toBe(true);
    }
    if (viewport) await page.setViewportSize(viewport);
    await pose(garden, 0);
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

test("wide laptop windows keep the landscape sequence across the 2:1 boundary", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1900, height: 949 });
  await page.goto("/#garden");
  const garden = page.locator("#garden");
  const opening = await pose(garden, 0);
  expect(opening.travel).toBeGreaterThan(3800);
  const spread = await pose(garden, 0.55);
  expect(Math.abs(spread.top)).toBeLessThan(1);
  expect(spread.width).toBeLessThan(opening.width * 0.5);
  await page.setViewportSize({ width: 1900, height: 951 });
  expect((await pose(garden, 0.75)).travel).toBeGreaterThan(3800);
});

test("wide desktop resizing keeps the opening, facades and horizontal gallery pinned", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const opening = page.locator("section[aria-labelledby=title]").locator("..");
  const interiors = page.locator("#interiors");
  const first = interiors.locator("[data-selected]").first();
  for (const viewport of [
    { width: 1900, height: 951 },
    { width: 1900, height: 949 },
    { width: 2240, height: 900 },
  ]) {
    await page.setViewportSize(viewport);
    for (const scene of [opening, page.locator("#facades"), interiors]) {
      const middle = await pose(scene, 0.5);
      expect(middle.travel).toBeGreaterThan(3 * viewport.height);
      expect(Math.abs(middle.top)).toBeLessThan(1);
    }
    await pose(interiors, 0.31);
    await expect(first).toBeInViewport({ ratio: 1 });
    await pose(interiors, 0.65);
    await expect(first).not.toBeInViewport();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(viewport.width);
  }
});
