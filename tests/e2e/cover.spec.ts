import { test, expect } from "@playwright/test";

test("the root exposes a readable English document", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle("Residences — Forma");
  await expect(
    page
      .getByRole("main")
      .getByRole("heading", { level: 1, name: "Residences" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      document
        .getAnimations()
        .filter((animation) => animation.timeline === document.timeline)
        .map((animation) => animation.finished),
    );
    await Promise.all(
      Array.from(
        document.querySelectorAll<HTMLImageElement>(
          "section[aria-labelledby=title] img",
        ),
        (image) => image.decode(),
      ),
    );
  });
  await page.screenshot({
    path: `artifacts/qa/pacing/cover-${info.project.name}.png`,
    fullPage: false,
  });
  expect(errors).toEqual([]);
});

test("private inputs stay outside the web root", async ({ request }) => {
  for (const path of [
    "/assets/originals/MEDIA_SOURCES.csv",
    "/references/architecture/reference.mp4",
    "/docs/assets-manifest.json",
  ]) {
    expect((await request.head(path)).status()).toBe(404);
  }
});

test("the full frame opens from the keyboard and returns focus", async ({
  page,
}) => {
  await page.goto("/");
  const open = page.getByRole("button", { name: "Full image" });
  const viewer = page.getByRole("dialog", { name: "Full image" });
  await page.keyboard.press("Tab");
  await expect(open).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(viewer).toBeVisible();
  await expect(viewer.getByRole("img")).toBeVisible();
  await expect(viewer.getByRole("button", { name: "Close" })).toBeFocused();
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Explore the facades" }),
  ).not.toBeFocused();
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  await expect(open).toBeFocused();
  await open.click();
  await viewer.getByRole("button", { name: "Close" }).click();
  await expect(viewer).toBeHidden();
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
});

test("reduced motion is static and the heading clears the bar on resize", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [1920, 1080],
    [390, 844],
    [320, 568],
    [844, 390],
    [1440, 900],
  ] as const) {
    await page.setViewportSize({ width, height });
    const bounds = await page.evaluate(() => {
      const heading = document.querySelector("h1");
      const bar = document.querySelector("nav");
      if (!heading || !bar) throw new Error("Missing cover content");
      const range = document.createRange();
      range.selectNodeContents(heading);
      const text = range.getBoundingClientRect();
      return {
        gap:
          heading.getBoundingClientRect().top -
          bar.getBoundingClientRect().bottom,
        left: text.left,
        right: text.right,
        width: document.documentElement.scrollWidth,
        motion: document.getAnimations().length,
      };
    });
    expect(bounds.motion).toBe(0);
    expect(bounds.gap).toBeGreaterThan(0);
    expect(bounds.left).toBeGreaterThanOrEqual(0);
    expect(bounds.right).toBeLessThanOrEqual(width);
    expect(bounds.width).toBe(width);
  }
});
