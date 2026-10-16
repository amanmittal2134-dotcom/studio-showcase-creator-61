/**
 * About section content contract.
 *
 * The bio is three short first-person paragraphs, 90 words in total: who I
 * help, how I work, what I care about. The quick-fact grid keeps the four
 * original tiles (Based in, Education, Tools, Focus) and adds Certification:
 * Google UX Design. The experience figure has to read "2+ years", the number
 * used everywhere else on the site, and no older figure may come back.
 */
import { test, expect } from "@playwright/test";
import { stabilize } from "./helpers/stabilize";

const ABOUT = "#about";
const FACT_LABELS = ["Based in", "Education", "Tools", "Focus", "Certification"];

test.describe("about section contract", () => {
  test("shows the five fact tiles with the right values", async ({ page }) => {
    await stabilize(page, "/#about");
    const tiles = page.locator(`${ABOUT} dl > div`);
    await expect(tiles).toHaveCount(FACT_LABELS.length);

    for (let i = 0; i < FACT_LABELS.length; i++) {
      const tile = tiles.nth(i);
      await expect(tile.locator("dt")).toHaveText(FACT_LABELS[i]);
      await expect(tile.locator("dd")).not.toHaveText("");
    }

    await expect
      .poll(() =>
        page.evaluate(() => {
          const dts = Array.from(document.querySelectorAll("#about dl dt"));
          const hit = dts.find((d) => d.textContent?.trim() === "Certification");
          return hit?.parentElement?.querySelector("dd")?.textContent?.trim() ?? "";
        }),
      )
      .toBe("Google UX Design");
  });

  test("bio is three first-person paragraphs of at most 90 words", async ({ page }) => {
    await stabilize(page, "/#about");
    const paras = await page.evaluate(() => {
      const bio = document.querySelector("#about .md\\:col-start-7");
      return Array.from(bio?.querySelectorAll("p") ?? []).map((p) =>
        (p.textContent ?? "").replace(/\s+/g, " ").trim(),
      );
    });

    expect(paras.length).toBe(3);
    const words = paras.reduce((n, p) => n + p.split(" ").length, 0);
    expect(words, `bio is ${words} words`).toBeLessThanOrEqual(90);
    for (const p of paras) {
      expect(/\bI\b|\bI'\b/.test(p), `paragraph is not first person: ${p}`).toBe(true);
    }
  });

  test("uses the site's experience figure and no older one", async ({ page }) => {
    await stabilize(page, "/#about");
    const text = await page.locator(ABOUT).innerText();
    expect(text).toContain("2+ years");
    for (const stale of [/1\.5\s*\+?/, /a little over a year/, /one year of/]) {
      expect(text, `${stale} should not appear`).not.toMatch(stale);
    }
  });
});
