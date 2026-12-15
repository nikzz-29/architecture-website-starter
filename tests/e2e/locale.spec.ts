import { expect, test } from "@playwright/test";
import { ru } from "../../src/i18n/ru";
import { en } from "../../src/i18n/en";

test.use({ javaScriptEnabled: true });

test("language choice persists in the server document and metadata", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  const language = page.locator("[data-language]");
  await expect(language).toHaveAttribute("data-language", "en");
  const russian = language.getByRole("button", { name: "Russian" });
  await russian.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await expect(page.locator("h1")).toHaveText(ru.cover.title);
  await expect(page).toHaveTitle(ru.meta.title);
  await expect(page.locator("meta[name=description]")).toHaveAttribute(
    "content",
    ru.meta.description,
  );
  const response = await page.reload();
  const html = await response?.text();
  expect(html).toContain('<html lang="ru"');
  expect(html).toContain(ru.meta.title);
  expect(html).toContain(ru.cover.lead);
  await expect(
    language.getByRole("button", { pressed: true }),
  ).toHaveAccessibleName("Русский");
  await expect(page.locator("#garden h2")).toContainText(ru.garden.title);
  await expect(page.locator("#credits h2")).toHaveText(ru.closing.credits);
  await language.getByRole("button", { name: "Английский" }).click();
  await expect(page).toHaveTitle(en.meta.title);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(errors).toEqual([]);
});

test("localized controls preserve residence, detail and interior across language changes", async ({
  page,
}) => {
  await page.goto("/#facades");
  const atlas = page.locator("#facades");
  const gallery = page.locator("#interiors");
  const change = page.locator("[data-language] [aria-pressed=false]");
  await atlas.getByRole("button", { name: "Next residence" }).click();
  await atlas.getByRole("button", { name: "Entry", exact: true }).click();
  await change.click();
  await expect(atlas.getByRole("button", { pressed: true })).toContainText(
    ru.residences["house-07"].name,
  );
  await expect(atlas.locator("button[aria-current=true]")).toHaveText(
    ru.features.Entry.label,
  );
  await expect(atlas.locator("figure img[aria-hidden=false]")).toHaveAttribute(
    "alt",
    ru.residences["house-07"].alt,
  );
  await gallery.evaluate((el) => el.scrollIntoView());
  await gallery.getByRole("button", { name: ru.gallery.next }).click();
  await expect(gallery.locator("h3")).toHaveText(
    ru.interiors["interior-1"].title,
  );
  await gallery
    .getByRole("button", {
      name: ru.actions.view(ru.interiors["interior-1"].title),
    })
    .click();
  await expect(gallery.getByRole("dialog")).toHaveAccessibleName(
    ru.interiors["interior-1"].title,
  );
  await page.keyboard.press("Escape");
  await change.click();
  await expect(gallery.locator("h3")).toHaveText(
    en.interiors["interior-1"].title,
  );
  await expect(atlas.locator("button[aria-current=true]")).toHaveText("Entry");
});

test("a language change holds the gallery and live pavilion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#interiors");
  await page.evaluate(() => document.fonts.ready);
  for (const id of ["interiors", "study"]) {
    const host = page.locator("#" + id);
    const y = await host.evaluate((el) => {
      scrollTo(
        0,
        scrollY +
          el.getBoundingClientRect().top +
          (el.clientHeight - innerHeight) * 0.5,
      );
      return scrollY;
    });
    const layer = host.locator(
      id === "study" ? "canvas[data-quality]" : "[data-selected=true]",
    );
    await expect(layer).toHaveCount(1);
    const node = await layer.elementHandle();
    await page.locator("[data-language] [aria-pressed=false]").click();
    await expect(page.locator("html")).toHaveAttribute(
      "lang",
      id === "study" ? "en" : "ru",
    );
    expect(await page.evaluate(() => scrollY)).toBe(y);
    expect(await layer.evaluate((el, original) => el === original, node)).toBe(
      true,
    );
  }
});

test("failed photographs and retry controls follow the current language", async ({
  page,
}) => {
  await page.route(
    /\/interior-4(?:\.jpg|-2560\.webp)$/,
    (route) => route.abort(),
    { times: 1 },
  );
  await page.goto("/#interiors");
  const gallery = page.locator("#interiors");
  await gallery
    .getByRole("button", { name: "First light", exact: true })
    .click();
  await expect(gallery.getByRole("status")).toContainText("Couldn’t load");
  await page
    .locator("[data-language]")
    .getByRole("button", { name: "Russian" })
    .click();
  await expect(gallery.getByRole("status")).toContainText(
    "Не удалось загрузить снимок «Первый свет».",
  );
  await gallery.getByRole("button", { name: "Повторить" }).click();
  await expect(gallery.locator("h3")).toHaveText("Первый свет");
  await expect(gallery.getByRole("status")).toBeEmpty();
});
