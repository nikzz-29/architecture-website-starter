import { expect, test, type Page } from "@playwright/test";

test.use({ javaScriptEnabled: true, reducedMotion: "no-preference" });

async function choose(page: Page, id: string) {
  const menu = page.locator("nav button[popovertarget]");
  if (await menu.isVisible()) await menu.click();
  await page.locator('nav a[href="#' + id + '"]:visible').click();
  await expect(page.locator("#chapters")).toBeHidden();
}

async function atEntry(page: Page, id: string) {
  await expect
    .poll(() =>
      page
        .locator("#" + id)
        .evaluate((element) => Math.abs(element.getBoundingClientRect().top)),
    )
    .toBeLessThan(1);
  await expect(page.locator("nav [aria-current]").first()).toHaveAttribute(
    "href",
    "#" + id,
  );
}

test("a wheel interrupts travel and a newer destination wins", async ({
  page,
}) => {
  await page.goto("/");
  await choose(page, "study");
  await page.waitForFunction(() => scrollY > 100);
  await page.mouse.wheel(0, -90);
  await page.waitForTimeout(140);
  const position = await page.evaluate(() => scrollY);
  await page.waitForTimeout(220);
  expect(await page.evaluate(() => scrollY)).toBe(position);
  expect(
    await page
      .locator("#study")
      .evaluate((el) => el.getBoundingClientRect().top),
  ).toBeGreaterThan(0);
  await choose(page, "garden");
  await page.waitForFunction((y) => scrollY > y + 40, position);
  await choose(page, "reading");
  await atEntry(page, "reading");
  await expect(page).toHaveURL(/#reading$/);
});

test("keyboard and history preserve chapter entries", async ({ page }) => {
  await page.goto("/");
  await page.locator('a[href="#reading"]').last().press("Enter");
  await atEntry(page, "reading");
  await page.keyboard.press("Tab");
  const next = page.locator("#reading a");
  await expect(next).toBeFocused();
  await page.keyboard.press("Enter");
  await atEntry(page, "facades");
  await page.goBack();
  await atEntry(page, "reading");
  await page.goForward();
  await atEntry(page, "facades");
});

test("reduced motion follows the native anchor immediately", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await choose(page, "garden");
  expect(
    await page
      .locator("#garden")
      .evaluate((el) => Math.abs(el.getBoundingClientRect().top)),
  ).toBeLessThan(1);
});
