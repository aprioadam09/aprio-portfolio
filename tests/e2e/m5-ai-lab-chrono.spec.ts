import { expect, test } from "@playwright/test";

test.describe("M5 Live AI Lab Confirmation Gate, RAG Simulator & CHRONO Section Sync", () => {
  test("enforces ModelConfirmModal before downloading CACNet/SIBI, runs Local RAG simulator, and syncs CHRONO tips across pinned sections", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Verify Page Title and Loki Footer Quote
    await expect(page).toHaveTitle("Aprio Adam Triansyah - Portfolio");
    await expect(page.locator("footer")).toContainText("For all time. Always.");

    // Open TemPad AI Lab from Hero and verify background scroll-lock is active
    await page.getByTestId("hero-launch-lab").click();
    await expect(page.getByTestId("tempad-app-ai-lab")).toBeVisible();
    const lockedOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(lockedOverflow).toBe("hidden");

    // 1. CACNet ONNX Photo & Live Camera download confirmation gate (20.6 MB)
    await expect(page.getByTestId("cacnet-canvas")).toBeVisible();
    await page.getByTestId("cacnet-run-btn").click();
    await expect(page.getByTestId("model-confirm-modal")).toBeVisible();
    await expect(page.getByTestId("model-confirm-modal")).toContainText("20.6 MB");
    await page.getByTestId("model-confirm-cancel").click();
    await expect(page.getByTestId("model-confirm-modal")).toHaveCount(0);

    await page.getByTestId("cacnet-mode-camera").click();
    await page.getByTestId("cacnet-camera-toggle").click();
    await expect(page.getByTestId("model-confirm-modal")).toBeVisible();
    await page.getByTestId("model-confirm-cancel").click();
    await page.getByTestId("cacnet-mode-photo").click();

    // 2. SIBI MediaPipe download confirmation gate (8.1 MB)
    await page.getByTestId("ailab-tab-sibi").click();
    await page.getByTestId("sibi-start-btn").click();
    await expect(page.getByTestId("model-confirm-modal")).toBeVisible();
    await expect(page.getByTestId("model-confirm-modal")).toContainText("8.1 MB");
    await page.getByTestId("model-confirm-cancel").click();
    await expect(page.getByTestId("model-confirm-modal")).toHaveCount(0);

    // 3. Instant 0 MB Local RAG Pipeline Simulator
    await page.getByTestId("ailab-tab-rag").click();
    await page.getByTestId("rag-query-input").fill("CACNet MobileNetV2 edge");
    await page.getByTestId("rag-run-btn").click();
    await expect(page.getByTestId("rag-answer-output")).toContainText("MobileNetV2");

    await page.getByTestId("tempad-close-btn").click();

    // 4. Verify interactive hover pose in compact mode, then expand and verify section poses & tips across pinned sections
    const expandBtn = page.getByTestId("chrono-expand-btn");
    await expect(expandBtn).toHaveAttribute("data-pose", "wave");
    await expandBtn.hover();
    await expect(expandBtn).toHaveAttribute("data-pose", "hover-float");

    await expandBtn.click();
    const chronoAside = page.getByTestId("chrono-companion");
    await expect(page.getByTestId("chrono-tip")).toContainText("vinyl");

    // Move cursor off CHRONO so section pose settles, then hover expanded mascot -> hover-float -> restore
    await page.mouse.move(10, 10);
    await expect(chronoAside).toHaveAttribute("data-pose", "wave");
    await page.getByTestId("chrono-mascot-btn").hover();
    await expect(chronoAside).toHaveAttribute("data-pose", "hover-float");
    await page.mouse.move(10, 10);
    await expect(chronoAside).toHaveAttribute("data-pose", "wave");

    await page.locator("#capabilities").scrollIntoViewIfNeeded();
    await expect(chronoAside).toHaveAttribute("data-pose", "confident");

    await page.locator("#timeline").scrollIntoViewIfNeeded();
    await expect(chronoAside).toHaveAttribute("data-pose", "presenting");
    await expect(page.getByTestId("chrono-tip")).toContainText("Sacred Timeline");

    await page.locator("#archives").scrollIntoViewIfNeeded();
    await expect(chronoAside).toHaveAttribute("data-pose", "double-thumbs");

    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expect(chronoAside).toHaveAttribute("data-pose", "celebrate");
    await expect(page.getByTestId("chrono-tip")).toContainText("collaborate");

    // Verify every preloaded CHRONO WebP sprite decoded with zero broken images
    const allPosesLoaded = await page.evaluate(() => {
      const imgs = Array.from(
        document.querySelectorAll('[data-testid="chrono-sprite-stage"] img'),
      ) as HTMLImageElement[];
      return (
        imgs.length === 6 &&
        imgs.every((img) => img.complete && img.naturalWidth > 0)
      );
    });
    expect(allPosesLoaded).toBe(true);
  });

  test("renders M5 AI Lab cleanly at 360px mobile with zero horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto("/");

    await page.getByTestId("hero-launch-lab").click();
    await expect(page.getByTestId("cacnet-run-btn")).toBeVisible();
    await page.getByTestId("ailab-tab-rag").click();
    await expect(page.getByTestId("rag-answer-output")).toBeVisible();
    await page.getByTestId("tempad-close-btn").click();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);
  });
});
