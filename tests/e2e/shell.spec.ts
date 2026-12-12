import { test, expect } from "@playwright/test";

test("the root exposes a readable English document", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle("Residential Studies");
  await expect(
    page
      .getByRole("main")
      .getByRole("heading", { level: 1, name: "Residential Studies" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: `artifacts/qa/00/shell-${info.project.name}.png`,
    fullPage: true,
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
