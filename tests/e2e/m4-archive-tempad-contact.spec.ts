import { expect, test } from "@playwright/test";

test.describe("M4 Project Archive, TemPad OS Core & Dispatch Contact", () => {
  test("filters archive, opens confidential case study, navigates all 5 TemPad OS apps, runs CLI easter egg, and toggles fullscreen", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Verify Vinyl Disc Soundtrack Dock expands upward with step-5 slider & live timestamp
    await expect(page.getByTestId("soundtrack-vinyl-btn")).toBeVisible();
    await page.getByTestId("soundtrack-vinyl-btn").click();
    await expect(page.getByTestId("soundtrack-popover")).toBeVisible();
    await expect(page.getByTestId("soundtrack-track-title")).toContainText("TVA");
    await expect(page.getByTestId("soundtrack-timestamp")).toContainText("00:00");
    await expect(page.getByTestId("soundtrack-vol-value")).toContainText("20%");
    await page.getByTestId("soundtrack-vol-slider").fill("35");
    await expect(page.getByTestId("soundtrack-vol-value")).toContainText("35%");
    await page.getByTestId("soundtrack-next").click();
    await expect(page.getByTestId("soundtrack-track-title")).toContainText(
      "Purpose Is Glorious",
    );
    await page.getByTestId("soundtrack-vinyl-btn").click();

    // Verify Hero View CV opens TemPad Dossier PDF preview with zoom/fit & Certificates sub-tab
    await page.getByTestId("hero-preview-cv").click();
    await expect(page.getByTestId("tempad-os-modal")).toBeVisible();
    await expect(page.getByTestId("tempad-cv-iframe")).toBeVisible();
    await page.getByTestId("cv-zoom-in").click();
    await expect(page.getByTestId("cv-zoom-level")).toContainText("115%");
    await page.getByTestId("cv-fit-width").click();
    await expect(page.getByTestId("cv-zoom-level")).toContainText("100%");
    await page.getByTestId("dossier-tab-certs").click();
    await expect(page.getByTestId("dossier-certificates-panel")).toContainText(
      "IBM Granite",
    );
    await page.getByTestId("tempad-close-btn").click();
    await expect(page.getByTestId("tempad-os-modal")).toHaveCount(0);

    // Verify Pinned Horizontal Project Showcase counter & All Projects Directory Modal
    await expect(page.getByTestId("archive-track-counter")).toContainText(
      "01 / 11",
    );
    await page.getByTestId("all-projects-btn").click();
    await expect(page.getByTestId("all-projects-modal")).toBeVisible();
    await page.getByTestId("all-projects-search").fill("SIAGA");
    await expect(page.getByTestId("all-projects-modal")).toContainText(
      "Peak-Season Operational Dashboard",
    );
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("all-projects-modal")).toHaveCount(0);

    // Filter Project Archive
    await expect(page.getByTestId("project-card-cacnet-edge")).toBeVisible();
    await page.getByTestId("archive-filter-enterprise-web").click();
    await expect(page.getByTestId("project-card-siaga-naru")).toBeVisible();
    await expect(page.getByTestId("project-card-cacnet-edge")).toHaveCount(0);

    // Open Confidential Case Study Modal
    await page.getByTestId("case-study-btn-siaga-naru").click();
    await expect(page.getByTestId("case-study-modal")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("case-study-modal")).toHaveCount(0);

    // Launch TemPad OS directly on CACNet demo from Archive
    await page.getByTestId("archive-filter-all").click();
    await page.getByTestId("launch-demo-cacnet-edge").click();
    await expect(page.getByTestId("tempad-os-modal")).toBeVisible();
    await expect(page.getByTestId("tempad-app-ai-lab")).toContainText("CACNet");

    // Toggle Fullscreen OS mode
    await page.getByTestId("tempad-fullscreen-toggle").click();
    await expect(page.getByTestId("tempad-os-modal")).toHaveAttribute(
      "data-fullscreen",
      "true",
    );

    // Test Terminal CLI commands including 616 easter egg
    await page.getByTestId("tempad-nav-terminal").click();
    await expect(page.getByTestId("tempad-app-terminal")).toBeVisible();
    await page.getByTestId("tempad-cli-input").fill("616");
    await page.getByTestId("tempad-cli-input").press("Enter");
    await expect(page.getByTestId("tempad-cli-output")).toContainText(
      "I love you 3000",
    );

    // Test Files, Dossier, and Config apps
    await page.getByTestId("tempad-nav-files").click();
    await expect(page.getByTestId("tempad-app-files")).toBeVisible();

    await page.getByTestId("tempad-nav-dossier").click();
    await expect(page.getByTestId("tempad-app-dossier")).toBeVisible();

    await page.getByTestId("tempad-nav-config").click();
    await expect(page.getByTestId("tempad-app-config")).toBeVisible();
    await page.getByTestId("sfx-toggle").click();
    await expect(page.getByTestId("sfx-toggle")).toContainText("ON");

    await page.getByTestId("tempad-close-btn").click();
    await expect(page.getByTestId("tempad-os-modal")).toHaveCount(0);

    // Verify Contact section visible
    await expect(page.getByTestId("contact-copy-email")).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });

  test("renders M4 cleanly at 360px mobile with zero horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto("/");

    await expect(page.getByTestId("project-card-cacnet-edge")).toBeVisible();
    await expect(page.getByTestId("contact-copy-email")).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });
});
