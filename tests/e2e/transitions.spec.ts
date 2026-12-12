import { expect, test, type Page } from "@playwright/test";

test.use({ javaScriptEnabled: true, reducedMotion: "no-preference" });

async function pose(page: Page, selector: string, progress: number) {
  return page.locator(selector).evaluate(async (el, fraction) => {
    const rect = el.getBoundingClientRect();
    const start = scrollY + rect.top - innerHeight;
    scrollTo(0, start + Math.min(innerHeight, rect.height) * fraction);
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
    "Island kitchen",
  );
  await expect(
    gallery.getByRole("button", { pressed: true }),
  ).toHaveAccessibleName("Island kitchen");
  const image = gallery.getByRole("img");
  await expect(image).toHaveJSProperty(
    "src",
    new URL("/media/interior-6.webp", page.url()).href,
  );
  await page.keyboard.press("End");
  await expect(
    page.getByRole("link", { name: "Back to top" }),
  ).toBeInViewport();
  await page.keyboard.press("Home");
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  expect(await pose(page, photo, 0.5)).toEqual(midway);
  await expect(image).toHaveJSProperty(
    "src",
    new URL("/media/interior-6.webp", page.url()).href,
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
