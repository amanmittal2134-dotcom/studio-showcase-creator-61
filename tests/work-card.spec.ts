/**
 * Case-study card content contract.
 *
 * A card in the Work grid shows exactly four things: the industry tag, the
 * platform tag, the title, and a one-line outcome. Like/view counts are not
 * shown here (they live in the realtime stats table), and the whole card is
 * one keyboard-focusable link with a visible focus ring.
 *
 * The grid renders a rotating subset of the 14 projects, so the assertions
 * run against the cards that are actually on the page rather than one fixed
 * project.
 */
import { test, expect } from "@playwright/test";
import { stabilize } from "./helpers/stabilize";

const CARD = 'a[aria-label*="case study ("]';

/** Largest spread radius (px) among a computed box-shadow's layers. */
function maxSpread(boxShadow: string): number {
  let max = 0;
  for (const m of boxShadow.matchAll(/0px 0px 0px ([\d.]+)px/g)) {
    max = Math.max(max, parseFloat(m[1]));
  }
  return max;
}

test.describe("case study card contract", () => {
  test("each card shows industry tag, platform tag, title and outcome only", async ({ page }) => {
    await stabilize(page, "/work");
    const cards = page.locator(CARD);
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const card = cards.nth(i);
      const tags = card.getByTestId("card-tags").locator("span");
      await expect(tags).toHaveCount(2);
      for (let t = 0; t < 2; t++) {
        await expect(tags.nth(t)).not.toHaveText("");
      }
      await expect(card.getByTestId("card-outcome")).not.toHaveText("");
      await expect(card.locator("h3")).not.toHaveText("");
    }
  });

  test("no like or view counts anywhere in the work grid", async ({ page }) => {
    await stabilize(page, "/work");
    const grid = page.getByTestId("work-grid");
    const text = (await grid.innerText()).toLowerCase();
    expect(text).not.toContain("likes");
    expect(text).not.toContain("views");
  });

  test("no card shows a 'Case study' label and tags are industry + platform only", async ({
    page,
  }) => {
    await stabilize(page, "/work");
    const cards = page.locator(CARD);
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);

    // DOM-scoped so cards the browser skipped rendering can't hide a label.
    await expect(cards.getByText("Case study", { exact: true })).toHaveCount(0);

    for (let i = 0; i < count; i++) {
      await expect(cards.nth(i).getByTestId("card-tags").locator("span")).toHaveCount(2);
    }
  });

  test("whole card is one link and keyboard focus draws a ring", async ({ page }) => {
    await stabilize(page, "/work");
    const card = page.locator(CARD).first();
    await card.scrollIntoViewIfNeeded();

    const href = await card.getAttribute("href");
    expect(href).toMatch(/^\/work\/[a-z]+$/);
    await expect(card).toHaveAccessibleName(/case study \(\d{4}\)/);

    const before = maxSpread(await card.evaluate((e) => getComputedStyle(e).boxShadow));

    // Land on the card with the keyboard so :focus-visible actually matches.
    await page.evaluate(() => {
      const target = document.querySelector('a[aria-label*="case study ("]');
      const anchor = document.createElement("a");
      anchor.href = "#";
      anchor.textContent = "anchor";
      anchor.style.cssText = "position:fixed;top:0;left:0";
      document.body.appendChild(anchor);
      target.parentNode.insertBefore(anchor, target);
      anchor.focus();
    });
    await page.keyboard.press("Tab");
    await expect(card).toBeFocused();

    const after = maxSpread(await card.evaluate((e) => getComputedStyle(e).boxShadow));
    expect(before).toBe(0);
    expect(after).toBeGreaterThan(0);
  });
});
