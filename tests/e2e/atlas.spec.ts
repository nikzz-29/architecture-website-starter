import { en } from "../../src/i18n/en";
import { expect, test } from "@playwright/test";
import { residences } from "../../src/features/explorer/selection";

test.use({ javaScriptEnabled: true, reducedMotion: "no-preference" });

test("atlas pin retraces its geometry without changing the last requested house", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#facades");
  const atlas = page.locator("#facades");
  const sample = (fraction: number) =>
    atlas.evaluate(async (el, p) => {
      const stage = el.firstElementChild,
        frame = el.querySelector("[aria-busy]"),
        index = el.querySelector("ul");
      if (!stage || !frame || !index) throw Error("Missing atlas");
      const travel = el.clientHeight - stage.clientHeight;
      scrollTo(0, el.getBoundingClientRect().top + scrollY + travel * p);
      await new Promise<void>((r) =>
        requestAnimationFrame(() => requestAnimationFrame(() => r())),
      );
      return {
        travel,
        top: stage.getBoundingClientRect().top,
        width: frame.clientWidth,
        left: index.getBoundingClientRect().left,
      };
    }, fraction);
  const poses = [];
  for (const p of [0, 0.25, 0.5, 0.75, 1]) {
    const pose = await sample(p);
    expect(pose.travel).toBeGreaterThan(900);
    expect(pose.top).toBe(0);
    poses.push(pose);
    for (const button of await atlas.locator("li button").all())
      await expect(button).toBeInViewport({ ratio: 1 });
  }
  expect(new Set(poses.map((p) => p.width + ":" + p.left)).size).toBe(5);
  const next = atlas.getByRole("button", { name: "Next residence" });
  await next.evaluate((button) => {
    if (button instanceof HTMLButtonElement)
      for (let i = 0; i < 3; i++) button.click();
  });
  const active = atlas.getByRole("button", { pressed: true });
  await expect(active).toContainText("Evening light");
  for (const [i, p] of [1, 0.75, 0.5, 0.25, 0].entries()) {
    expect(await sample(p)).toEqual(poses[4 - i]);
    await expect(active).toContainText("Evening light");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect((await sample(0)).travel).toBe(0);
});

test("each detail follows its source and the modal locks the page", async ({
  page,
}) => {
  await page.goto("/#facades");
  const atlas = page.locator("#facades");
  for (const item of residences) {
    await atlas
      .getByRole("button", {
        name: new RegExp("^" + en.residences[item.id].name),
      })
      .click();
    const group = atlas.getByRole("group", {
      name: en.residences[item.id].name + " details",
    });
    for (const { id, position } of item.studies) {
      const { label: name, note } = en.features[id];
      const tab = group.getByRole("button", { name, exact: true });
      await tab.click();
      await expect(tab).toHaveAttribute("aria-current", "true");
      await expect(group).toContainText(note);
      const crop = group.locator("[aria-hidden] > span");
      await expect(crop).toHaveCSS("background-position", position);
      await expect(crop).toHaveCSS("background-image", new RegExp(item.id));
    }
  }
  const open = atlas.getByRole("button", { name: "Enlarge Evening light" });
  await open.click();
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  await expect(
    page.getByRole("button", { name: "Close photograph" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
});
