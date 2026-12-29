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

    // Read all 5 letters atomically in one frame to avoid mid-scramble IPC skew
    const snapshot = await page.evaluate(() => {
      const items = [];
      for (let i = 0; i < 5; i++) {
        const el = document.querySelector(`[data-testid="loki-letter-${i}"]`);
        items.push({
          fontIndex: el?.getAttribute("data-font-index") ?? "",
          color: el?.getAttribute("data-color") ?? "",
        });
      }
      return items;
    });
    expect(new Set(snapshot.map((s) => s.fontIndex)).size).toBe(5);
    for (let i = 1; i < snapshot.length; i++) {
      expect(snapshot[i].color).not.toBe(snapshot[i - 1].color);
    }
    expect(
      snapshot.filter((s) => s.color === "#34D399").length,
    ).toBeLessThanOrEqual(2);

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

    // Hero Launch AI Lab opens shared TemPad OS modal
    await page.getByTestId("hero-launch-lab").click();
    await expect(page.getByTestId("tempad-os-modal")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("tempad-os-modal")).toHaveCount(0);

    // CHRONO starts compact by default -> expand -> persists across reload -> collapse cleanly
    await expect(page.getByTestId("chrono-expand-btn")).toBeVisible();
    await page.getByTestId("chrono-expand-btn").click();
    await expect(page.getByTestId("chrono-companion")).toBeVisible();

    await page.reload();
    await expect(page.getByTestId("chrono-companion")).toBeVisible();
    await page.getByTestId("chrono-minimize-btn").click();
    await expect(page.getByTestId("chrono-expand-btn")).toBeVisible();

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
    await expect(page.getByTestId("chrono-expand-btn")).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });
});
