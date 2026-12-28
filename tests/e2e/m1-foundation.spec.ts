import { expect, test } from "@playwright/test";

test.describe("M1 Foundation Shell", () => {
  test("renders desktop shell, toggles EN/ID and CRT FX inside TemPad, and closes via Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await expect(
      page.locator("header").getByRole("img", { name: "AAT Ribbon Logo" }),
    ).toBeVisible();
    await expect(page.getByTestId("jakarta-clock")).toContainText("WIB");
    await expect(page.getByTestId("crt-overlay")).toBeVisible();

    await expect(page.locator("#capabilities h2")).toContainText(
      "TECH STACK & GITHUB ACTIVITY",
    );
    await page.getByTestId("locale-toggle").click();
    await expect(page.locator("#capabilities h2")).toContainText(
      "TECH STACK & AKTIVITAS GITHUB",
    );

    await page.reload();
    await expect(page.locator("#capabilities h2")).toContainText(
      "TECH STACK & AKTIVITAS GITHUB",
    );

    // Open TemPad OS -> Config -> toggle CRT FX off -> Escape closes TemPad
    await page.getByTestId("tempad-trigger").click();
    await expect(page.getByTestId("tempad-os-modal")).toBeVisible();
    await page.getByTestId("tempad-nav-config").click();
    await page.getByTestId("crt-toggle").click();
    await expect(page.getByTestId("crt-overlay")).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("tempad-os-modal")).toHaveCount(0);

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });

  test("renders mobile 360px layout with zero horizontal overflow and working drawer", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto("/");

    await page.getByTestId("mobile-menu-toggle").click();
    await expect(page.getByTestId("mobile-menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("mobile-menu")).toHaveCount(0);

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });
});
