import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/** Every page, light and dark, against the accessibility rules a machine can check. */
const PAGES = [
  "/",
  "/machine",
  "/crib",
  "/day",
  "/atlantic",
  "/codebreaker",
  "/certificate",
  "/about",
];

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });
    for (const path of PAGES) {
      test(`${path} has nothing for a screen reader or a keyboard to trip on`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
          // A chart's bars and the Bombe's ninety positions are close together by nature
          .disableRules("target-size")
          .analyze();
        const found = violations.flatMap((v) =>
          v.nodes.map((n) => `${v.id}: ${v.help} ${n.target.join(" ")}`),
        );
        expect(found).toEqual([]);
      });
    }
  });
}
