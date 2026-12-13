import { test, expect } from "@playwright/test";

const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("navigation links lead to the correct sections", async ({
  page,
}) => {
  const isMobile = (page.viewportSize()?.width ?? 1440) < 768;

  const header = page.getByRole("banner");

  const navigation = header.getByRole("navigation", {
    name: isMobile ? "Mobile navigation" : "Main navigation",
    exact: true,
  });

  for (const { label, href } of navigationLinks) {
    if (isMobile) {
      await header
        .getByRole("button", { name: "Open navigation" })
        .click();

      await expect(navigation).toBeVisible();
    }

    const link = navigation.getByRole("link", {
      name: label,
      exact: true,
    });

    await expect(link).toHaveAttribute("href", href);

    await link.click();

    await expect(page).toHaveURL(
      new RegExp(`${href}$`),
    );

    await expect(page.locator(href)).toBeInViewport();

    if (isMobile) {
      await expect(
        page.locator("#mobile-navigation"),
      ).toBeHidden();

      await expect(
        header.getByRole("button", {
          name: "Open navigation",
        }),
      ).toHaveAttribute("aria-expanded", "false");
    }
  }
});

test("navigation supports keyboard interaction", async ({
  page,
}) => {
  const isMobile = (page.viewportSize()?.width ?? 1440) < 768;

  const header = page.getByRole("banner");

  if (isMobile) {
    const menuButton = header.getByRole("button", {
      name: /^(Open|Close) navigation$/,
    });

    const navigation = page.locator("#mobile-navigation");

    await expect(navigation).toBeHidden();

    await menuButton.focus();

    await expect(menuButton).toBeFocused();

    await menuButton.press("Enter");

    await expect(navigation).toBeVisible();

    await expect(menuButton).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    const aboutLink = navigation.getByRole("link", {
      name: "About",
      exact: true,
    });

    await aboutLink.focus();

    await expect(aboutLink).toBeFocused();

    await aboutLink.press("Escape");

    await expect(navigation).toBeHidden();

    await expect(menuButton).toHaveAttribute(
      "aria-expanded",
      "false",
    );

    await expect(menuButton).toBeFocused();
  } else {
    const link = header
      .getByRole("navigation", {
        name: "Main navigation",
      })
      .getByRole("link", {
        name: "Capabilities",
        exact: true,
      });

    await link.focus();

    await expect(link).toBeFocused();

    await link.press("Enter");

    await expect(page).toHaveURL(/#capabilities$/);

    await expect(
      page.locator("#capabilities"),
    ).toBeInViewport();
  }
});

test("contact call to action navigates to contact", async ({
  page,
}) => {
  const isMobile = (page.viewportSize()?.width ?? 1440) < 768;

  const header = page.getByRole("banner");

  if (isMobile) {
    await header
      .getByRole("button", { name: "Open navigation" })
      .click();
  }

  const contactLink = header.getByRole("link", {
    name: /let's talk/i,
  });

  await expect(contactLink).toBeVisible();

  await contactLink.click();

  await expect(page).toHaveURL(/#contact$/);

  await expect(
    page.locator("#contact"),
  ).toBeInViewport();

  if (isMobile) {
    await expect(
      page.locator("#mobile-navigation"),
    ).toBeHidden();
  }
});

test("direct anchor navigation displays the capabilities section", async ({
  page,
}) => {
  await page.goto("/#capabilities");

  await expect(page).toHaveURL(/#capabilities$/);

  const heading = page.locator("#capabilities-heading");

  await expect(heading).toBeVisible();

  await expect(heading).toBeInViewport();

  const isMobile = (page.viewportSize()?.width ?? 1440) < 768;

  if (isMobile) {
    await expect
      .poll(async () => {
        return heading.evaluate((element) => {
          const header = document.querySelector("header");

          if (!header) return false;

          return (
            element.getBoundingClientRect().top >=
            header.getBoundingClientRect().bottom
          );
        });
      })
      .toBe(true);
  }
});
