import { expect, test } from "@playwright/test";

/**
 * FAQ contract, from the brief:
 *  - exactly the six client-focused questions, in order
 *  - every answer under 40 words (rendered text and schema text)
 *  - FAQPage JSON-LD still emitted on `/` and matching the visible answers
 *  - no em/en dashes in the copy
 */
const QUESTIONS = [
  "How much does a project cost?",
  "How long does a typical project take?",
  "What do I need to prepare before we start?",
  "Do you work with my timezone?",
  "How many revisions are included?",
  "What do I receive at handoff?",
];

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.locator("#faq").scrollIntoViewIfNeeded();
  // Collapsed <details> content isn't rendered, so open every panel first.
  await page.locator("#faq details").evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
});

test("shows the six client questions in order", async ({ page }) => {
  const heading = page.locator("#faq").getByRole("heading", { level: 2 });
  await expect(heading).toBeVisible();

  const shown = await page.locator("#faq details > summary h3").allInnerTexts();
  expect(shown.map((s) => s.trim())).toEqual(QUESTIONS);
});

test("every rendered answer stays under 40 words", async ({ page }) => {
  const answers = page.locator("#faq details div.mt-4");
  await expect(answers).toHaveCount(QUESTIONS.length);

  for (const answer of await answers.all()) {
    const text = (await answer.innerText()).replace(/\s+/g, " ");
    expect(words(text), `answer over 40 words: ${text.slice(0, 40)}`).toBeLessThan(40);
    expect(text).not.toMatch(/—|–/);
  }
});

test("FAQPage schema still matches the visible answers", async ({ page }) => {
  const faq = await page.evaluate(() => {
    const blocks = [...document.querySelectorAll('script[type="application/ld+json"]')];
    for (const b of blocks) {
      const node = JSON.parse(b.textContent || "{}");
      if (node["@type"] === "FAQPage") return node.mainEntity;
    }
    return null;
  });

  expect(faq).not.toBeNull();
  expect(faq!.map((q: any) => q.name)).toEqual(QUESTIONS);

  for (const q of faq!) {
    const text = q.acceptedAnswer.text as string;
    expect(words(text), `schema answer over 40 words: ${q.name}`).toBeLessThan(40);
    expect(text).not.toMatch(/—|–/);
    // Rendered copy and schema copy agree on the substance.
    await expect(page.locator("#faq details").filter({ hasText: q.name })).toContainText(
      text.split(",")[0].slice(0, 28),
    );
  }
});
