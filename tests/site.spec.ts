import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import works from "../public/content/artworks.json" with { type: "json" };
test("A1 A2 A4 routing, localized runtime content and persistence", async ({
  page,
}) => {
  await page.route("**/artist.json", (r) =>
    r.fulfill({ json: { bio: { en: "Painter", de: "Malerin" } } }),
  );
  await page.route("**/contact.json", (r) =>
    r.fulfill({
      json: { intro: { en: "Hello" }, email: "studio@example.org" },
    }),
  );
  await page.goto("/");
  await page.getByText("Artist", { exact: true }).click();
  await expect(page).toHaveURL(/#artist$/);
  await page.getByText("DE", { exact: true }).click();
  await page.reload();
  await expect(page.locator("main")).toContainText("Malerin");
  await page.getByText("Kontakt", { exact: true }).click();
  await expect(page.locator("main")).toContainText("Hello");
  await page.goBack();
  await expect(page.locator("main")).toContainText("Malerin");
});
test("A3 new work after reload, missing image and corrupt files", async ({
  page,
}) => {
  const warnings: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "warning") warnings.push(m.text());
  });
  await page.goto("/");
  await expect(page.locator(".work")).toHaveCount(works.length);
  await page.route("**/artworks.json", (r) =>
    r.fulfill({
      json: [
        ...works,
        null,
        {
          ...works[0],
          id: "extra",
          image: "absent.jpg",
          title: { en: "New work" },
        },
      ],
    }),
  );
  await page.reload();
  await expect(page.locator(".work")).toHaveCount(works.length + 1);
  await expect(page.locator(".work").last()).toContainText("New work");
  await expect(page.locator(".missing")).toBeVisible();
  await page.route("**/artist.json", (r) => r.fulfill({ body: "{" }));
  await page.route("**/contact.json", (r) => r.fulfill({ status: 404 }));
  await page.goto("/?empty#artist");
  await expect(page.locator("main p")).toHaveCount(0);
  await expect(page.locator("h1")).toBeVisible();
  await expect.poll(() => warnings.length).toBeGreaterThanOrEqual(4);
});
test("A5 A6 keyboard and animated dialog", async ({ page }) => {
  await page.goto("/");
  const work = page.locator(".work").first();
  await work.focus();
  await page.keyboard.press("Enter");
  const dialog = page.locator("dialog");
  await expect(dialog).toContainText(works[0].description.en);
  await expect(dialog.locator("img")).toHaveAttribute("style", /transform/);
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText(works[1].title.en);
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText(works[0].size);
  await page.keyboard.press("Escape");
  await expect(work).toBeFocused();
  await work.click();
  await dialog.getByLabel("Close").click();
  await work.click();
  await page.mouse.click(4, 4);
  await expect(dialog).toBeHidden();
});
test("A6 pointer and scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1080, height: 500 });
  await page.goto("/");
  await page
    .locator(".work")
    .first()
    .hover({ position: { x: 50, y: 60 } });
  await expect(page.locator("#glow")).toHaveCSS("opacity", "1");
  await expect(page.locator(".work img").first()).toHaveAttribute(
    "style",
    /rotate/,
  );
  const last = page.locator("article").last();
  await expect(last).toHaveCSS("opacity", "0");
  await last.scrollIntoViewIfNeeded();
  await expect(last).toHaveCSS("opacity", "1");
});
for (const touch of [false, true])
  test("A7 A8 accessible gallery " + touch, async ({ browser }) => {
    const context = await browser.newContext({
      locale: "de-DE",
      hasTouch: touch,
      reducedMotion: touch ? "no-preference" : "reduce",
      viewport: { width: 390, height: 820 },
    });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
    const first = page.locator(".work").first();
    await first.hover();
    await expect(page.locator("#glow")).toBeHidden();
    await expect(first.locator("img")).not.toHaveAttribute("style", /rotate/);
    await expect(page.locator("article").first()).toHaveCSS("opacity", "1");
    expect(
      (await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze())
        .violations,
    ).toEqual([]);
    await first.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("dialog")).toContainText(works[0].title.de);
    await context.close();
  });
test("A8 body text contrast on artist, contact and dialog", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const hash of ["artist", "contact", "gallery"]) {
    await page.goto("/#" + hash);
    if (hash === "gallery") await page.locator(".work").first().click();
    await expect(page.locator("p").first()).toBeVisible();
    await expect(page.locator(".info, dialog[open]")).toHaveCSS("opacity", "1");
    expect(
      (await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze())
        .violations,
    ).toEqual([]);
  }
});
