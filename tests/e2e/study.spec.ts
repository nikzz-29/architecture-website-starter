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

test.describe("pavilion choreography", () => {
  test.use({ javaScriptEnabled: true, reducedMotion: "no-preference" });
  test("wide framing reverses, resizes and gives keyboard access to credits", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1900, height: 949 });
    await page.goto("/#study");
    const study = page.locator("#study");
    const pose = async (progress: number) =>
      study.evaluate(async (host, value) => {
        const stage = host.firstElementChild;
        const frame = host.querySelector("[data-framing]");
        if (!stage || !frame) throw Error("Missing pavilion framing");
        const distance = host.clientHeight - stage.clientHeight;
        scrollTo(
          0,
          scrollY + host.getBoundingClientRect().top + distance * value,
        );
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
        return {
          distance,
          top: stage.getBoundingClientRect().top,
          width: frame.getBoundingClientRect().width,
        };
      }, progress);
    const start = await pose(0);
    expect(start.distance).toBeGreaterThan(3000);
    const full = await pose(0.2);
    expect(full.width).toBeGreaterThan(start.width * 1.2);
    expect(Math.abs((await pose(0.8)).top)).toBeLessThan(1);
    expect(await pose(0.2)).toEqual(full);
    await page.setViewportSize({ width: 1200, height: 600 });
    expect((await pose(0.5)).distance).toBeGreaterThan(2000);
    const credits = study.getByRole("link", { name: "Image credits" });
    await credits.focus();
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("heading", { name: "Image credits" }),
    ).toBeInViewport();
    await expect(
      page.getByRole("button", { name: "Chapter index" }),
    ).toHaveText("Credits");
    await expect(page.locator('nav [aria-current="location"]')).toHaveCount(0);
    await page.keyboard.press("Tab");
    const back = page.getByRole("link", { name: "Back to top" });
    await expect(back).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#top$/);
  });
});
