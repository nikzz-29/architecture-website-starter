import { en } from "../../src/i18n/en";
import { expect, test, type Page } from "@playwright/test";
import { interiors } from "../../src/features/gallery/interiors";

test.use({ javaScriptEnabled: true });

async function visit(page: Page) {
  await page.goto("/#interiors");
  const gallery = page.getByRole("region", { name: "Interiors" });
  await expect(gallery).toBeInViewport();
  return gallery;
}

test("all six interiors keep the image, caption and active thumbnail together", async ({
  page,
}, info) => {
  await page.goto("/");
  const facade = page
    .locator("#facades")
    .getByRole("button", { name: /^Stone spine/ });
  await facade.click();
  await expect(facade).toHaveAttribute("aria-pressed", "true");
  const gallery = page.locator("#interiors");
  await gallery.evaluate((el) => el.scrollIntoView());
  const next = gallery.getByRole("button", { name: "Next interior" });
  const previous = gallery.getByRole("button", { name: "Previous interior" });
  for (const [index, item] of interiors.entries()) {
    const thumb = gallery.getByRole("button", {
      name: en.interiors[item.id].title,
      exact: true,
    });
    if (info.project.use.hasTouch) await thumb.tap();
    else await thumb.click();
    await expect(
      gallery.getByRole("button", { pressed: true }),
    ).toHaveAccessibleName(en.interiors[item.id].title);
    await expect(gallery.getByRole("heading", { level: 3 })).toHaveText(
      en.interiors[item.id].title,
    );
    await expect(
      gallery.getByText(en.interiors[item.id].caption),
    ).toBeVisible();
    await expect(gallery.locator("header span")).toHaveText(`${index + 1} / 6`);
    const image = gallery.getByRole("img", { name: en.interiors[item.id].alt });
    await expect(image).toHaveJSProperty(
      "currentSrc",
      new URL(`/media/delivery/${item.id}-2560.webp`, page.url()).href,
    );
    await image.evaluate((img) => {
      if (img instanceof HTMLImageElement) return img.decode();
    });
  }
  await next.click();
  await expect(gallery.getByRole("heading", { level: 3 })).toHaveText(
    "Glass stair",
  );
  await previous.click();
  await expect(gallery.getByRole("heading", { level: 3 })).toHaveText(
    "First light",
  );
  await expect(facade).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page).toHaveURL(/#top$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
});

test("arrow keys move thumbnail focus and the viewer returns it on dismissal", async ({
  page,
}) => {
  const gallery = await visit(page);
  const first = gallery.getByRole("button", {
    name: "Glass stair",
    exact: true,
  });
  await first.press("ArrowLeft");
  const last = gallery.getByRole("button", {
    name: "First light",
    exact: true,
  });
  await expect(last).toBeFocused();
  await expect(last).toHaveAttribute("aria-pressed", "true");
  await last.press("ArrowRight");
  await expect(first).toBeFocused();
  await expect(first).toHaveAttribute("aria-pressed", "true");
  const open = gallery.getByRole("button", { name: /View full photograph/ });
  await open.press("Enter");
  const dialog = gallery.getByRole("dialog", { name: "Glass stair" });
  const close = dialog.getByRole("button");
  await expect(close).toBeFocused();
  await expect(dialog.getByRole("img")).toHaveAttribute(
    "src",
    "/media/interior-2.jpg",
  );
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await close.click();
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test("a delayed interior cannot replace a newer selection", async ({
  page,
}) => {
  const hold = Promise.withResolvers<void>();
  const released = Promise.withResolvers<void>();
  await page.route(/\/interior-1(?:\.jpg|-2560\.webp)$/, async (route) => {
    await hold.promise;
    try {
      await route.continue();
    } finally {
      released.resolve();
    }
  });
  const gallery = await visit(page);
  const next = gallery.getByRole("button", { name: "Next interior" });
  const title = gallery.getByRole("heading", { level: 3 });
  await next.click();
  await expect(gallery.getByRole("status")).toContainText("Loading");
  await expect(title).toHaveText("Glass stair");
  await next.click();
  await expect(title).toHaveText("Soft edges");
  hold.resolve();
  await released.promise;
  await expect(
    gallery.getByRole("button", { pressed: true }),
  ).toHaveAccessibleName("Soft edges");
  await expect(gallery.getByRole("img")).toHaveJSProperty(
    "currentSrc",
    new URL("/media/delivery/interior-5-2560.webp", page.url()).href,
  );
});

test("missing thumbnails remain selectable and a failed switch retains the last image", async ({
  page,
}) => {
  await page.route("**/interior-4-small.webp", (route) => route.abort());
  await page.route(
    /\/interior-4(?:\.jpg|-2560\.webp)$/,
    (route) => route.abort(),
    {
      times: 1,
    },
  );
  const gallery = await visit(page);
  const last = gallery.getByRole("button", {
    name: "First light",
    exact: true,
  });
  await expect(last).toHaveText("6");
  await last.click();
  await expect(gallery.getByRole("status")).toContainText("Couldn’t load");
  await expect(gallery.getByRole("img")).toHaveJSProperty(
    "currentSrc",
    new URL("/media/delivery/interior-2-2560.webp", page.url()).href,
  );
  await gallery.getByRole("button", { name: "Retry" }).press("Enter");
  await expect(last).toBeFocused();
  await expect(last).toHaveAttribute("aria-pressed", "true");
  await expect(gallery.getByRole("status")).toBeEmpty();
});

test("an unavailable opening photograph can be replaced", async ({ page }) => {
  await page.route(/\/interior-2(?:\.jpg|-2560\.webp)$/, (route) =>
    route.abort(),
  );
  const gallery = await visit(page);
  await expect(gallery.getByRole("status")).toContainText("Couldn’t load");
  await expect(
    gallery.getByRole("button", { name: /View full photograph/ }),
  ).toHaveCount(0);
  await gallery.getByRole("button", { name: "Next interior" }).click();
  await expect(gallery.getByRole("heading", { level: 3 })).toHaveText(
    "Mirror stone",
  );
  await expect(gallery.getByRole("status")).toBeEmpty();
});

test("reduced motion is static at small and wide sizes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const gallery = await visit(page);
  for (const width of [320, 390, 768, 901, 1440, 1920]) {
    await page.setViewportSize({ width, height: 844 });
    await gallery.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await gallery.getByRole("button", { name: "Next interior" }).click();
    await expect(gallery.getByRole("status")).toBeEmpty();
    expect(
      await gallery.evaluate(
        (el) => el.getAnimations({ subtree: true }).length,
      ),
    ).toBe(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await expect(
      gallery.getByRole("button", { pressed: true }),
    ).toBeInViewport();
  }
});

test.describe("static gallery", () => {
  test.use({ javaScriptEnabled: false });
  test("photographs can be reached directly without scripts", async ({
    page,
    request,
  }) => {
    const gallery = await visit(page);
    await expect(gallery.getByRole("link")).toHaveCount(6);
    for (const item of interiors) {
      const path = `/media/${item.id}.jpg`;
      await expect(
        gallery.getByRole("link", { name: en.interiors[item.id].title }),
      ).toHaveAttribute("href", path);
      expect((await request.get(path)).ok()).toBe(true);
    }
  });
});

test("short landscape keeps the photograph, caption and choices together", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [720, 844]) {
    await page.setViewportSize({ width, height: 390 });
    for (const id of ["facades", "interiors"]) {
      const section = page.locator("#" + id);
      await section.evaluate((el) => el.scrollIntoView());
      await expect(
        section.getByRole("button", { pressed: true }),
      ).toBeInViewport({ ratio: 1 });
      await expect(
        section.locator(id === "facades" ? "figcaption" : "h3"),
      ).toBeInViewport({ ratio: 1 });
      await expect(section.getByRole("img")).toBeInViewport({ ratio: 0.98 });
    }
  }
});
