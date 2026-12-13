import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("homepage loads successfully", async ({ page }) => {
  await expect(page).toHaveTitle(
    /Qudus Adebola Lawal/,
  );

  await expect(
    page.getByRole("heading", { level: 1 }),
  ).toBeVisible();
});

test("all major portfolio sections exist", async ({ page }) => {
  const sections = [
    "about",
    "work",
    "capabilities",
    "contact",
  ];

  for (const section of sections) {
    await expect(
      page.locator(`#${section}`),
    ).toBeVisible();
  }
});

test("all six project cards are present", async ({ page }) => {
  const projectCards = page.locator("#work article");

  await expect(projectCards).toHaveCount(6);
});

test("all project images load successfully", async ({ page }) => {
  const images = page.locator("#work article img");

  await expect(images).toHaveCount(7);

  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();

    await expect(image).toBeVisible();

    await expect
      .poll(async () =>
        image.evaluate(
          (element: HTMLImageElement) =>
            element.complete && element.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
});

test("project engineering details expand and collapse", async ({
  page,
}) => {
  const details = page.locator("#work article details").first();
  const summary = details.locator("summary");

  await expect(details).not.toHaveAttribute("open", "");

  await summary.click();

  await expect(details).toHaveAttribute("open", "");

  await summary.click();

  await expect(details).not.toHaveAttribute("open", "");
});

test("capability accordions operate independently", async ({
  page,
}) => {
  const accordions = page.locator("#capabilities details");

  await expect(accordions).toHaveCount(4);

  const first = accordions.nth(0);
  const second = accordions.nth(1);

  await first.locator("summary").click();

  await expect(first).toHaveAttribute("open", "");
  await expect(second).not.toHaveAttribute("open", "");

  await second.locator("summary").click();

  await expect(first).toHaveAttribute("open", "");
  await expect(second).toHaveAttribute("open", "");
});

test("capability accordion supports keyboard interaction", async ({
  page,
}) => {
  const details = page.locator("#capabilities details").first();
  const summary = details.locator("summary");

  await summary.focus();

  await expect(summary).toBeFocused();

  await summary.press("Enter");

  await expect(details).toHaveAttribute("open", "");

  await summary.press("Enter");

  await expect(details).not.toHaveAttribute("open", "");
});

test("page has no horizontal overflow", async ({ page }) => {
  const dimensions = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    contentWidth: document.documentElement.scrollWidth,
  }));

  expect(dimensions.contentWidth).toBeLessThanOrEqual(
    dimensions.viewportWidth,
  );
});
