import { expect, test } from "@playwright/test";

test.describe("M3 Skills Matrix, GitHub Heatmap & Sacred Timeline", () => {
  test("renders 5 monochrome skill groups, live/cached GitHub heatmap, and interactive Sacred Timeline filters", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Verify all 5 skill groups
    for (const gid of [
      "ai-cv",
      "llm-data",
      "web-auto",
      "embedded-iot",
      "creative",
    ]) {
      await expect(page.getByTestId(`skill-group-${gid}`)).toBeVisible();
    }

    // Verify GitHub API & heatmap loaded
    await expect(page.getByTestId("github-heatmap")).toBeVisible();
    await expect(page.getByTestId("github-sync-badge")).toBeVisible({
      timeout: 10000,
    });

    // Verify Sacred Timeline nodes & branch filters
    await expect(page.getByTestId("timeline-node-infomedia-intern")).toBeVisible();
    await expect(page.getByTestId("timeline-node-prasmul-edu")).toBeVisible();
    await expect(page.getByTestId("timeline-node-iais-award")).toBeVisible();

    await page.getByTestId("timeline-filter-work").click();
    await expect(page.getByTestId("timeline-node-infomedia-intern")).toBeVisible();
    await expect(page.getByTestId("timeline-node-prasmul-edu")).toHaveCount(0);

    await page.getByTestId("timeline-filter-education").click();
    await expect(page.getByTestId("timeline-node-prasmul-edu")).toBeVisible();
    await expect(page.getByTestId("timeline-node-infomedia-intern")).toHaveCount(0);

    await page.getByTestId("timeline-filter-awards-org").click();
    await expect(page.getByTestId("timeline-node-iais-award")).toBeVisible();

    await page.getByTestId("timeline-filter-all").click();
    await expect(page.getByTestId("timeline-node-infomedia-intern")).toBeVisible();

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
    await expect(page.getByTestId("timeline-node-infomedia-intern")).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });
});
