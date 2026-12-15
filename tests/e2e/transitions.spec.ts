import { expect, test, type Page } from "@playwright/test";

test.use({ javaScriptEnabled: true, reducedMotion: "no-preference" });

async function pose(page: Page, selector: string, progress: number) {
  return page.locator(selector).evaluate(async (el, fraction) => {
    const rect = el.getBoundingClientRect();
    const start = scrollY + rect.top - innerHeight;
    const reading = document.getElementById("reading");
    const pinnedPortrait =
      reading &&
      el.closest("section")?.getAttribute("aria-labelledby") === "approach" &&
      getComputedStyle(document.querySelector("main section") ?? el)
        .position === "sticky";
    const offset = pinnedPortrait
      ? (scrollY + reading.getBoundingClientRect().top) *
        (fraction >= 1 ? fraction : 0.26 + 0.24 * fraction)
      : start + Math.min(innerHeight, rect.height) * fraction;
    scrollTo(0, offset);
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    );
    const image = el.querySelector("img");
    if (!image) throw Error("Missing photograph");
    return {
      clip: getComputedStyle(el).clipPath,
      transform: getComputedStyle(image).transform,
    };
  }, progress);
}

test("photo framing follows native scroll in either direction and resets on motion preference changes", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const selector of [
    "section[aria-labelledby=approach] figure",
    "#interiors [aria-busy]",
  ]) {
    const early = await pose(page, selector, 0.3);
    expect(early.clip).toContain("inset");
    expect(early.transform).not.toBe("none");
    const late = await pose(page, selector, 0.65);
    expect(late.clip).not.toBe(early.clip);
    expect(late.transform).not.toBe(early.transform);
    expect(await pose(page, selector, 0.3)).toEqual(early);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(selector)).toHaveCSS("clip-path", "none");
    await expect(page.locator(selector + " img")).toHaveCSS(
      "transform",
      "none",
    );
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.locator(selector)).toHaveCSS("clip-path", early.clip);
    expect(await pose(page, selector, 1.05)).toEqual({
      clip: "none",
      transform: "none",
    });
  }
});

test("resize and fast gallery changes keep the last selection through a reversal", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const photo = "#interiors [aria-busy]";
  await pose(page, photo, 0.5);
  await page.setViewportSize({ width: 820, height: 410 });
  const midway = await pose(page, photo, 0.5);
  const next = page.getByRole("button", { name: "Next interior" });
  await next.evaluate((button) => {
    if (button instanceof HTMLButtonElement)
      for (let i = 0; i < 3; i++) button.click();
  });
  const gallery = page.locator("#interiors");
  await expect(gallery.getByRole("heading", { level: 3 })).toHaveText(
    "Veined light",
  );
  await expect(
    gallery.getByRole("button", { pressed: true }),
  ).toHaveAccessibleName("Veined light");
  const image = gallery.getByRole("img");
  await expect(image).toHaveJSProperty(
    "currentSrc",
    new URL("/media/delivery/interior-6-2560.webp", page.url()).href,
  );
  const end = await page.evaluateHandle(() => ({
    settled: new Promise<number>((resolve) => {
      function onEnd() {
        const remaining =
          document.documentElement.scrollHeight - innerHeight - scrollY;
        if (remaining > 1) return;
        document.removeEventListener("scrollend", onEnd);
        resolve(remaining);
      }
      document.addEventListener("scrollend", onEnd);
    }),
  }));
  await page.keyboard.press("End");
  await expect(
    page.getByRole("link", { name: "Back to top" }),
  ).toBeInViewport();
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollHeight - innerHeight - scrollY,
      ),
    )
    .toBeLessThanOrEqual(1);
  expect(await end.evaluate(({ settled }) => settled)).toBeLessThanOrEqual(1);
  await end.dispose();
  await page.keyboard.press("Home");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  expect(await pose(page, photo, 0.5)).toEqual(midway);
  await expect(image).toHaveJSProperty(
    "currentSrc",
    new URL("/media/delivery/interior-6-2560.webp", page.url()).href,
  );
  await expect(
    gallery.getByRole("button", { name: "View full photograph" }),
  ).toBeEnabled();
});

test("the pavilion still survives blocked worker creation", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.Worker = new Proxy(window.Worker, {
      construct() {
        document.documentElement.dataset.workerBlocked = "true";
        throw new DOMException("Worker disabled", "SecurityError");
      },
    });
  });
  await page.goto("/#study");
  await expect(page.locator("html")).toHaveAttribute(
    "data-worker-blocked",
    "true",
  );
  await expect(page.locator("#study img")).toHaveJSProperty(
    "naturalWidth",
    1800,
  );
  await expect(page.locator("#study img")).toHaveCSS("opacity", "1");
  await expect(page.getByRole("link", { name: "Back to top" })).toBeVisible();
});

test("the pinned cover holds an interrupted pose and retraces it on reverse", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      document
        .getAnimations()
        .filter((a) => a.timeline === document.timeline)
        .map((a) => a.finished),
    );
  });
  const cover = page.locator("section[aria-labelledby=title]");
  const sample = (progress?: number) =>
    cover.evaluate(async (el, position) => {
      const reading = document.getElementById("reading");
      if (!reading) throw Error("Missing editorial");
      if (position !== undefined)
        scrollTo(
          0,
          Math.round(
            (scrollY + reading.getBoundingClientRect().top) * position,
          ),
        );
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
      const photo = el.querySelector("img");
      const title = el.querySelector("h1 span");
      if (!photo || !title) throw Error("Missing cover layers");
      return {
        top: el.getBoundingClientRect().top,
        clip: getComputedStyle(el).clipPath,
        width: photo.getBoundingClientRect().width,
        type: getComputedStyle(title).transform,
      };
    }, progress);
  const early = await sample(0.18);
  const middle = await sample(0.5);
  expect(middle.top).toBe(0);
  expect(middle.width).toBeGreaterThan(early.width);
  expect(middle.type).not.toEqual(early.type);
  expect(middle.clip).not.toEqual(early.clip);
  await page.waitForTimeout(300);
  expect(await sample()).toEqual(middle);
  expect((await sample(0.8)).clip).not.toEqual(middle.clip);
  expect(await sample(0.5)).toEqual(middle);
  expect((await sample(1.2)).top).toBeLessThan(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(cover).toHaveCSS("position", "relative");
  await expect(cover).toHaveCSS("clip-path", "none");
});

test("Tab and Shift+Tab reveal the focused opening controls", async ({
  page,
}) => {
  await page.goto("/");
  const full = page.getByRole("button", { name: "Full image" });
  const link = page.getByRole("link", { name: "Explore the facades" });
  await page.keyboard.press("Tab");
  await expect(full).toBeFocused();
  const nav = page.getByRole("navigation");
  const controls = await nav
    .locator(
      "a:visible,button[popovertarget]:visible,[data-language] button:visible",
    )
    .all();
  expect(controls.length).toBeGreaterThan(0);
  for (const control of controls) {
    await page.keyboard.press("Tab");
    await expect(control).toBeFocused();
  }
  const start = page.getByRole("link", { name: /Start the study/ });
  await page.keyboard.press("Tab");
  await expect(start).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect(link).toBeInViewport();
  await expect(link.locator("..")).toHaveCSS("opacity", "1");
  await page.keyboard.press("Shift+Tab");
  await expect(start).toBeFocused();
  await expect(start).toBeInViewport();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test("the opening releases into a usable explorer after resizing mid-scroll", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => scrollTo(0, innerHeight * 0.54));
  const cover = page.locator("section[aria-labelledby=title]");
  await expect(cover).toHaveCSS("position", "sticky");
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(cover).toHaveCSS("position", "relative");
  await expect(cover).toHaveCSS("clip-path", "none");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator("#reading").evaluate((el) => el.scrollIntoView());
  const jump = page.getByRole("link", { name: "Explore the facades" });
  await expect(jump).toBeInViewport();
  await jump.click();
  await expect(page).toHaveURL(/#facades$/);
  const brick = page.getByRole("button", { name: /^Brick corner/ });
  await brick.click();
  await expect(brick).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Home");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.keyboard.press("PageDown");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  await expect(brick).toHaveAttribute("aria-pressed", "true");
});

test("the horizontal passage reverses without advancing the selected interior", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const gallery = page.locator("#interiors");
  const start = await gallery.evaluate(
    (el) => el.getBoundingClientRect().top + scrollY,
  );
  async function sample(fraction: number) {
    return gallery.evaluate(
      async (el, y) => {
        scrollTo(0, y);
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
        return el.querySelector("[aria-busy]")?.getBoundingClientRect().left;
      },
      start + fraction * 550,
    );
  }
  const early = await sample(0.15);
  const middle = await sample(0.5);
  const late = await sample(0.95);
  expect(early).toBeGreaterThan(middle ?? 0);
  expect(middle).toBeGreaterThan(late ?? 0);
  await gallery.getByRole("button", { name: "Next interior" }).click();
  await expect(gallery.getByRole("heading", { level: 3 })).toHaveText(
    "Mirror stone",
  );
  expect(await sample(0.5)).toEqual(middle);
  await expect(
    gallery.getByRole("button", { pressed: true }),
  ).toHaveAccessibleName("Mirror stone");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(gallery).toHaveCSS("position", "relative");
  await expect(gallery.locator("[data-forward]")).toHaveCount(0);
});

test("photo displacement respects the pointer and releases its context", async ({
  page,
}, info) => {
  await page.goto("/#facades");
  const frame = page.locator("#facades [aria-busy]");
  const canvas = frame.locator("canvas");
  await expect(frame.getByRole("img")).toHaveJSProperty("complete", true);
  await page.mouse.move(110, 300);
  await page.mouse.move(300, 330, { steps: 10 });
  if (info.project.use.hasTouch) {
    await expect(canvas).toHaveCount(0);
    return;
  }
  await expect(canvas).toHaveCount(1);
  const handle = await canvas.elementHandle();
  await expect(canvas).toHaveCSS("opacity", "0");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(canvas).toHaveCount(0);
  expect(
    await handle?.evaluate(
      (el) =>
        el instanceof HTMLCanvasElement &&
        el.getContext("webgl2")?.isContextLost(),
    ),
  ).toBe(true);
});

test("chapter navigation tracks each destination and returns to the cover", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation");
  for (const id of [
    "reading",
    "facades",
    "interiors",
    "garden",
    "study",
    "top",
  ]) {
    const index = nav.getByRole("button", { name: "Chapter index" });
    if (await index.isVisible()) await index.click();
    await nav.locator('a[href="#' + id + '"]:visible').click();
    await expect(page).toHaveURL(new RegExp("#" + id + "$"));
    await expect(
      nav.locator('a[aria-current="location"]').first(),
    ).toHaveAttribute("href", "#" + id);
    await expect(page.locator("#" + id)).toBeInViewport();
  }
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
