import { expect, test } from "@playwright/test";

test.describe("M6 Performance, Race Conditions & Background-Process Reliability", () => {
  test("handles RAG Enter-submit animation, mid-loading tab switch persistence, and Stop cancellation with zero console errors", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });

    // Intercept /api/rag-chat with deterministic delay to test mid-flight tab switch & Stop button
    await page.route("**/api/rag-chat", async (route) => {
      await new Promise((r) => setTimeout(r, 450));
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          answer: "Aprio built Lightweight CACNet with MobileNetV2 [PROJ-FILE-01].",
          mode: "gemini-rag",
          model: "gemini-helium",
          totalChunks: 34,
          retrievalMs: 1.4,
          generationMs: 420,
          chunks: [
            {
              chunkId: "PROJ-FILE-01",
              source: "Project // Lightweight CACNet for Edge Devices",
              category: "PROJECT",
              text: "Modified CACNet using MobileNetV2.",
              score: 0.94,
            },
          ],
        }),
      });
    });

    await page.goto("/");
    await page.getByTestId("hero-launch-lab").click();
    await page.getByTestId("ailab-tab-rag").click();

    // 1. Submit via Enter key -> optimistic bubble & animated loading appear immediately
    const input = page.getByTestId("rag-query-input");
    await input.fill("Ceritakan skripsi CACNet");
    await input.press("Enter");
    await expect(page.getByTestId("rag-loading-state")).toBeVisible();

    // 2. Switch tabs to DOSSIER while RAG is still loading, then switch back
    await page.getByTestId("tempad-nav-dossier").click();
    await expect(page.getByTestId("tempad-app-dossier")).toBeVisible();
    await page.waitForTimeout(550);
    await page.getByTestId("tempad-nav-ai-lab").click();

    // Preserved completed RAG answer must be visible in NATURAL mode (no [PROJ-FILE-01] jargon)
    await expect(page.getByTestId("rag-answer-output")).toContainText(
      "MobileNetV2",
    );
    await expect(page.getByTestId("rag-answer-output")).not.toContainText(
      "[PROJ-FILE-01]",
    );

    // Switch to RAG MODE -> inline technical citation & chunk details appear
    await page.getByTestId("rag-mode-inspect").click();
    await expect(page.getByTestId("rag-answer-output")).toContainText(
      "[PROJ-FILE-01]",
    );
    await page.getByTestId("rag-mode-natural").click();

    // 3. Submit another question and immediately click STOP to test AbortController cancel
    await input.fill("Pertanyaan kedua yang dibatalkan");
    await input.press("Enter");
    await expect(page.getByTestId("rag-cancel-btn")).toBeVisible();
    await page.getByTestId("rag-cancel-btn").click();
    await expect(page.getByTestId("rag-loading-state")).toHaveCount(0);

    expect(pageErrors).toEqual([]);
  });

  test("maintains ref-counted scroll lock across nested modals and handles rapid soundtrack skips cleanly", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Open TemPad -> open nested ModelConfirmModal -> close inner -> lock must remain -> close outer -> lock must clear
    await page.getByTestId("hero-launch-lab").click();
    await page.getByTestId("cacnet-run-btn").click();
    await expect(page.getByTestId("model-confirm-modal")).toBeVisible();
    await page.getByTestId("model-confirm-cancel").click();

    const overflowWhileTempadOpen = await page.evaluate(
      () => document.body.style.overflow,
    );
    expect(overflowWhileTempadOpen).toBe("hidden");

    await page.getByTestId("tempad-close-btn").click();
    const overflowAfterClose = await page.evaluate(
      () => document.body.style.overflow,
    );
    expect(overflowAfterClose).not.toBe("hidden");

    // Rapid soundtrack skip before/during YT load
    await page.getByTestId("soundtrack-vinyl-btn").click();
    await page.getByTestId("soundtrack-next").click();
    await expect(page.getByTestId("soundtrack-track-title")).toContainText(
      "Purpose Is Glorious",
    );
    await page.getByTestId("soundtrack-next").click();
    await expect(page.getByTestId("soundtrack-track-title")).toContainText("TVA");

    expect(pageErrors).toEqual([]);
  });
});
