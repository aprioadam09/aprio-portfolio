import { expect, test } from "@playwright/test";

test.describe("M3 One-Screen Capabilities & Loki CRT Sacred Timeline", () => {
  test("renders tabbed tech stack, GitHub heatmap, and interactive Loki CRT Sacred Timeline monitor", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Verify 3-track alternating Tech Stack marquee, Pause/Grid toggle, and PostgreSQL/Neon/Supabase split
    await expect(page.getByTestId("skills-tracks-container")).toHaveAttribute(
      "data-mode",
      "marquee",
    );
    await expect(page.getByTestId("skill-track-data-web")).toContainText(
      "PostgreSQL",
    );
    await expect(page.getByTestId("skill-track-data-web")).toContainText(
      "Neon",
    );
    await expect(page.getByTestId("skill-track-data-web")).toContainText(
      "Supabase",
    );
    await expect(page.getByTestId("skill-track-data-web")).toContainText(
      "Remotion",
    );
    await expect(page.getByTestId("skill-track-embedded-iot")).toContainText(
      "ESP32",
    );
    await expect(page.getByTestId("skill-track-embedded-iot")).toContainText(
      "CANopen",
    );
    await expect(page.getByTestId("skills-tracks-container")).not.toContainText(
      "Canva",
    );
    await page.getByTestId("skills-marquee-toggle").click();
    await expect(page.getByTestId("skills-tracks-container")).toHaveAttribute(
      "data-mode",
      "grid",
    );
    await page.getByTestId("skills-marquee-toggle").click();

    // Verify GitHub heatmap loaded
    await expect(page.getByTestId("github-heatmap")).toBeVisible();
    await expect(page.getByTestId("github-sync-badge")).toBeVisible({
      timeout: 10000,
    });

    // Verify Loki CRT Sacred Timeline monitor & node inspector interaction
    await expect(page.getByTestId("timeline-inspector-org")).toContainText(
      "PT Infomedia Nusantara",
    );
    await page.getByTestId("timeline-node-prasmul-edu").click();
    await expect(page.getByTestId("timeline-inspector-org")).toContainText(
      "Universitas Prasetiya Mulya",
    );

    // Verify branch filter updates active inspector node
    await page.getByTestId("timeline-filter-awards-org").click();
    await expect(page.getByTestId("timeline-inspector-org")).toContainText(
      "IAIS",
    );

    await page.getByTestId("timeline-filter-all").click();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });

  test("renders M3 cleanly at 360px mobile with zero horizontal page overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto("/");

    await expect(page.getByTestId("github-heatmap")).toBeVisible();
    await expect(page.getByTestId("timeline-inspector")).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });
});
