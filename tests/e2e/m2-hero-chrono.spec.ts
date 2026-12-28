import { expect, test } from "@playwright/test";

test.describe("M2 Hero, 3D Flip TVA ID Card & CHRONO Companion", () => {
  test("renders Loki APRIO 5-letter slots, flips TVA ID Card, opens TemPad from Hero, and persists CHRONO collapse", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Verify Loki APRIO 5 letter slots, zero vertical jitter, unique fonts, and color invariants
    const word = page.getByTestId("loki-aprio-word");
    await expect(word).toBeVisible();
    const boxBefore = await word.boundingBox();
    await word.click();
    await page.waitForTimeout(300);
    const boxAfter = await word.boundingBox();
    expect(boxBefore?.height).toBe(boxAfter?.height);

    const fontIndices: string[] = [];
    const colors: string[] = [];
    for (let i = 0; i < 5; i++) {
      const letter = page.getByTestId(`loki-letter-${i}`);
      await expect(letter).toBeVisible();
      fontIndices.push((await letter.getAttribute("data-font-index")) ?? "");
      colors.push((await letter.getAttribute("data-color")) ?? "");
    }
    expect(new Set(fontIndices).size).toBe(5);
    for (let i = 1; i < colors.length; i++) {
      expect(colors[i]).not.toBe(colors[i - 1]);
    }
    expect(colors.filter((c) => c === "#34D399").length).toBeLessThanOrEqual(2);

    // Flip TVA ID Card via click and verify state
    const card = page.getByTestId("tva-id-card");
    await expect(card).toHaveAttribute("data-flipped", "false");
    await card.click();
    await expect(card).toHaveAttribute("data-flipped", "true");
    await expect(page.getByTestId("id-card-copy-email")).toBeVisible();

    // Flip back via keyboard Enter
    await card.focus();
    await page.keyboard.press("Enter");
    await expect(card).toHaveAttribute("data-flipped", "false");

    // Hero Launch AI Lab opens shared TemPad modal
    await page.getByTestId("hero-launch-lab").click();
    await expect(page.getByTestId("tempad-standby-modal")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("tempad-standby-modal")).toHaveCount(0);

    // CHRONO companion visible -> minimize -> persists across reload
    await expect(page.getByTestId("chrono-companion")).toBeVisible();
    await page.getByTestId("chrono-minimize-btn").click();
    await expect(page.getByTestId("chrono-expand-btn")).toBeVisible();

    await page.reload();
    await expect(page.getByTestId("chrono-expand-btn")).toBeVisible();
    await page.getByTestId("chrono-expand-btn").click();
    await expect(page.getByTestId("chrono-companion")).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });

  test("renders M2 cleanly at 360px mobile with zero horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto("/");

    await expect(page.getByTestId("loki-aprio-word")).toBeVisible();
    await expect(page.getByTestId("tva-id-card")).toBeVisible();
    await expect(page.getByTestId("chrono-companion")).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });
});
