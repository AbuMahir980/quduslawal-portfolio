import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
});

test("homepage has no detectable accessibility violations", async ({
  page,
}) => {
  const results = await new AxeBuilder({ page })
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ])
    .analyze();

  expect(results.violations).toEqual([]);
});

test("expanded capability panels have no detectable accessibility violations", async ({
  page,
}) => {
  const summaries = page.locator("#capabilities details summary");

  for (const summary of await summaries.all()) {
    await summary.click();
  }

  const results = await new AxeBuilder({ page })
    .include("#capabilities")
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ])
    .analyze();

  expect(results.violations).toEqual([]);
});

test("expanded project details have no detectable accessibility violations", async ({
  page,
}) => {
  const summaries = page.locator("#work article details summary");

  for (const summary of await summaries.all()) {
    await summary.click();
  }

  const results = await new AxeBuilder({ page })
    .include("#work")
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ])
    .analyze();

  expect(results.violations).toEqual([]);
});
