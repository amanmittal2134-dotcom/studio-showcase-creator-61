/**
 * Tools strip content contract.
 *
 * The strip between the hero and the about section is a static, single-row
 * list of exactly five items: Figma, Design systems, UX research, Prototyping
 * and Usability testing. Adobe XD, Canva and Photoshop are not shown.
 *
 * Nothing here may move: the row carries no CSS animation or transform, so it
 * looks identical with `prefers-reduced-motion: reduce` and without it.
 */
import { test, expect } from "@playwright/test";
import { stabilize } from "./helpers/stabilize";

const STRIP = 'ul[aria-label="Tools and methods"]';
const ITEMS = ["Figma", "Design systems", "UX research", "Prototyping", "Usability testing"];

test.describe("tools strip contract", () => {
  test("shows exactly the five tools, in order, on one row", async ({ page }) => {
    await stabilize(page, "/");
    const strip = page.locator(STRIP);
    await expect(strip).toBeVisible();

    const labels = strip.locator("li:not([aria-hidden])");
    await expect(labels).toHaveCount(ITEMS.length);
    for (let i = 0; i < ITEMS.length; i++) {
      await expect(labels.nth(i)).toHaveText(ITEMS[i]);
    }

    // One row: every label shares a top edge and none wraps.
    const tops = await labels.evaluateAll((els) =>
      els.map((el) => Math.round(el.getBoundingClientRect().top)),
    );
    expect(new Set(tops).size, "labels are not on a single row").toBe(1);
  });

  test("does not scroll sideways at any width", async ({ page }) => {
    await stabilize(page, "/");
    for (const width of [360, 375, 394, 414, 640, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await expect
        .poll(
          () =>
            page.evaluate(
              () =>
                document.documentElement.scrollWidth -
                document.documentElement.clientWidth,
            ),
          { message: `horizontal overflow at ${width}px` },
        )
        .toBe(0);
    }
  });

  test("is static: no animation, no transform, identical under reduced motion", async ({
    page,
  }) => {
    await stabilize(page, "/");
    const strip = page.locator(STRIP);

    const style = await strip.evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        animationName: cs.animationName,
        animationDuration: cs.animationDuration,
        transform: cs.transform,
        sectionAnimation: getComputedStyle(el.closest("section")!).animationName,
        sectionTransform: getComputedStyle(el.closest("section")!).transform,
      };
    });
    expect(style.animationName).toBe("none");
    expect(style.transform).toBe("none");
    expect(style.sectionAnimation).toBe("none");
    expect(style.sectionTransform).toBe("none");

    // Same result with reduced motion forced on.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect
      .poll(() =>
        strip.evaluate((el) => {
          const cs = getComputedStyle(el);
          return `${cs.animationName}|${cs.transform}`;
        }),
      )
      .toBe("none|none");
  });

  test("Adobe XD, Canva and Photoshop are gone from the homepage", async ({ page }) => {
    await stabilize(page, "/");
    const body = await page.locator("body").innerText();
    // Word boundaries so "canvas" never trips the Canva check.
    for (const removed of [/Adobe\s+XD/i, /\bCanva\b/i, /Photoshop/i]) {
      expect(body, `${removed} should not appear`).not.toMatch(removed);
    }
  });
});
