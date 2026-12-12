import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: true });

test("the introduction leads to keyboard selection and a dismissible full view", async ({
  page,
}) => {
  await page.goto("/");
  const jump = page.getByRole("link", { name: "Explore the facades" });
  await jump.press("Enter");
  await expect(page).toHaveURL(/#facades$/);
  const area = page.getByRole("region", { name: "Facade studies" });
  const previous = area.getByRole("button", { name: "Previous residence" });
  await page.keyboard.press("Tab");
  await expect(previous).toBeFocused();
  await previous.press("Enter");
  await expect(area.getByRole("button", { pressed: true })).toContainText(
    "Evening light",
  );
  await area.getByRole("button", { name: "Next residence" }).press("Space");
  await expect(area.getByRole("button", { pressed: true })).toContainText(
    "Timber canopy",
  );
  await area.getByRole("button", { name: /Stone spine/ }).press("Enter");
  const open = area.getByRole("button", { name: "Enlarge Stone spine" });
  await open.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Stone spine" });
  await expect(dialog.getByRole("img")).toHaveAttribute(
    "src",
    "/media/house-02.webp",
  );
  await expect(dialog.getByRole("button")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await dialog.getByRole("button").click();
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test("late brick response cannot overwrite the stone caption or image", async ({
  page,
}) => {
  const hold = Promise.withResolvers<void>();
  const intercepted = Promise.withResolvers<void>();
  const finished = Promise.withResolvers<void>();
  await page.route("**/house-07.webp", async (route) => {
    intercepted.resolve();
    await hold.promise;
    try {
      await route.continue();
    } finally {
      finished.resolve();
    }
  });
  await page.goto("/#facades");
  const area = page.locator("#facades");
  const caption = area.locator("figcaption");
  const image = area.getByRole("figure").getByRole("img");
  await area.getByRole("button", { name: /Brick corner/ }).click();
  await intercepted.promise;
  await expect(area.getByRole("status")).toContainText("Loading");
  await expect(caption).toContainText("Timber canopy");
  await expect(image).toHaveJSProperty(
    "src",
    new URL("/media/house-08.webp", page.url()).href,
  );
  await area.getByRole("button", { name: /Stone spine/ }).click();
  await expect(caption).toContainText("Stone spine");
  hold.resolve();
  await finished.promise;
  await expect(image).toHaveJSProperty(
    "src",
    new URL("/media/house-02.webp", page.url()).href,
  );
  await expect(area.getByRole("button", { pressed: true })).toContainText(
    "Stone spine",
  );
  await expect(caption).toContainText("Stone spine");
});

test("failed requests keep the displayed image and allow retry", async ({
  page,
}) => {
  await page.route("**/house-03.webp", (route) => route.abort(), { times: 1 });
  await page.goto("/#facades");
  const area = page.locator("#facades");
  const target = area.getByRole("button", { name: /Evening light/ });
  await target.click();
  await expect(area.getByRole("status")).toContainText("retry");
  await expect(area.locator("figcaption")).toContainText("Timber canopy");
  await expect(area.getByRole("figure").getByRole("img")).toHaveJSProperty(
    "src",
    new URL("/media/house-08.webp", page.url()).href,
  );
  await target.click();
  await expect(area.locator("figcaption")).toContainText("Evening light");
  await expect(area.getByRole("status")).toBeEmpty();
});

test.describe("touch", () => {
  test.use({
    hasTouch: true,

    reducedMotion: "reduce",
  });
  test("every rail item opens its matching photograph without motion", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Explore the facades" }).tap();
    const area = page.locator("#facades");
    for (const id of ["07", "02", "03", "08"]) {
      const item = area
        .locator("li button")
        .filter({ has: page.locator(`img[src$="-${id}-small.webp"]`) });
      await item.tap();
      await expect(item).toHaveAttribute("aria-pressed", "true");
      await area.getByRole("button", { name: /Enlarge/ }).tap();
      const dialog = area.getByRole("dialog");
      await expect(dialog.getByRole("img")).toHaveAttribute(
        "src",
        `/media/house-${id}.webp`,
      );
      await dialog.getByRole("button").tap();
    }
    await area.getByRole("button", { name: "Next residence" }).tap();
    await expect(area.locator("figcaption")).toContainText("Brick corner");
    await area.getByRole("button", { name: "Previous residence" }).tap();
    await expect(area.locator("figcaption")).toContainText("Timber canopy");
    expect(
      await area.evaluate((el) => el.getAnimations({ subtree: true }).length),
    ).toBe(0);
  });
});

test.describe("static access", () => {
  test.use({ javaScriptEnabled: false });
  test("each labelled link leads to a real exterior when scripting is off", async ({
    page,
    request,
  }) => {
    await page.goto("/#facades");
    const links = page.locator("#facades").getByRole("link");
    await expect(links).toHaveCount(4);
    for (const link of await links.all()) {
      const url = await link.getAttribute("href");
      if (!url) throw new Error("Missing photograph URL");
      const result = await request.get(url);
      expect(result.ok()).toBe(true);
      expect(result.headers()["content-type"]).toBe("image/webp");
    }
  });
});

test("failed exterior preview keeps its named selection usable", async ({
  page,
}) => {
  await page.route("**/house-07-small.webp", (route) => route.abort());
  await page.goto("/#facades");
  const brick = page.getByRole("button", { name: /^Brick corner/ });
  await expect(brick.locator("img")).toBeHidden();
  await brick.click();
  await expect(brick).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#facades figcaption")).toContainText(
    "Brick corner",
  );
});
