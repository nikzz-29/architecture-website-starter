import { test, expect } from "@playwright/test";

test("the conceptual still and return link survive reduced motion or disabled scripts", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#study");
  const study = page.getByRole("region", { name: "Floating planes" });
  const image = study.getByRole("img", { name: /stepped pavilion/ });
  await expect(image).toHaveJSProperty("naturalWidth", 1800);
  await expect(study.locator("canvas")).toHaveCount(0);
  await expect(study.getByText(/across the pavilion/).first()).toBeHidden();
  await page.getByRole("link", { name: /Back to top/ }).click();
  await expect(page).toHaveURL(/#top$/);
});

test.describe("interactive study", () => {
  test.use({ javaScriptEnabled: true, reducedMotion: "no-preference" });
  test("an incomplete framebuffer leaves the still visible", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      WebGL2RenderingContext.prototype.checkFramebufferStatus = function () {
        document.documentElement.dataset.incomplete = "true";
        return this.FRAMEBUFFER_UNSUPPORTED;
      };
    });
    await page.goto("/#study");
    await expect(page.locator("html")).toHaveAttribute(
      "data-incomplete",
      "true",
    );
    await expect(page.locator("#study img")).toHaveCSS("opacity", "1");
    await expect(page.locator("#study canvas[data-quality]")).toHaveCount(0);
  });
  test("leaving, returning and changing motion preference release and recreate the renderer", async ({
    page,
  }) => {
    await page.goto("/#study");
    const active = page.locator("#study canvas[data-quality]");
    await expect(active).toHaveCount(1);
    const first = await active.evaluateHandle((c) => c);
    await page.evaluate(() => scrollTo(0, 0));
    await expect(page.locator("#study canvas")).toHaveCount(0);
    expect(
      await first.evaluate(
        (c) =>
          c instanceof HTMLCanvasElement &&
          c.getContext("webgl2")?.isContextLost(),
      ),
    ).toBe(true);
    await page.locator("#study").scrollIntoViewIfNeeded();
    await expect(active).toHaveCount(1);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("#study canvas")).toHaveCount(0);
    await expect(page.locator("#study img")).toHaveCSS("opacity", "1");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(active).toHaveCount(1);
  });
});
