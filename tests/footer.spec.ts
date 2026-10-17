import { expect, test } from "@playwright/test";

/**
 * Footer contract, from the brief:
 *  - logo, three link groups (Work, Blog, Contact), email, LinkedIn
 *  - no "one-person design studio" line
 *  - a working "Back to top" link
 *  - 44px tap areas and no horizontal overflow on a phone
 */
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.locator("footer").scrollIntoViewIfNeeded();
});

test("footer shows logo, the three groups, email and LinkedIn only", async ({ page }) => {
  const footer = page.locator("footer");
  await expect(footer.getByRole("link", { name: "amanuxui" })).toBeVisible();

  const headings = await footer.locator("h2").allInnerTexts();
  expect(headings.map((h) => h.trim().toLowerCase())).toEqual(["work", "blog", "contact"]);

  await expect(footer.getByRole("link", { name: "work@uxaman.space" })).toBeVisible();
  await expect(footer.getByRole("link", { name: "LinkedIn", exact: true })).toBeVisible();

  // Dropped from the simplified footer.
  await expect(footer.getByText(/one-person/i)).toHaveCount(0);
  await expect(footer.getByRole("link", { name: "Instagram" })).toHaveCount(0);
  await expect(footer.getByRole("link", { name: /phone|\+91/i })).toHaveCount(0);
});

test("back to top link returns the page to the top", async ({ page }) => {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.getByRole("link", { name: /back to top/i }).click();
  await expect
    .poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 })
    .toBeLessThan(5);
});

test.describe("footer on a phone", () => {
  test.use({ viewport: { width: 394, height: 674 } });

  test("footer links are phone-sized and never widen the page", async ({ page }) => {
    const footer = page.locator("footer");
    for (const link of await footer.locator("a").all()) {
      const box = await link.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBe(0);
  });
});
