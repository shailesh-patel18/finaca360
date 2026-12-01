import path from "path";
import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR = process.env.CI
  ? path.join(process.cwd(), "test-results", "screenshots")
  : path.join(
      "C:",
      "Users",
      "SHAILESH PATEL",
      ".gemini",
      "antigravity",
      "brain",
      "89ab2032-2673-4e11-8429-688493df9a37"
    );

test.describe("Phase 3 Hero, 3D phone stage, StatusOrb, and Trust strip", () => {
  test("renders hero & trust strip cleanly across 390, 768, 1280 and changes orb state", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Runs responsive checks in one project");

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    // 1. Desktop 1280px
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    // H1 visible immediately without waiting for 3D
    const h1 = page.getByRole("heading", {
      level: 1,
      name: "Know what's safe to spend, every day.",
    });
    await expect(h1).toBeVisible();
    await expect(page.getByText("Private by design", { exact: true })).toBeVisible();
    await expect(page.getByText("Biometric lock", { exact: true })).toBeVisible();
    await expect(page.getByText("No ads, ever", { exact: true })).toBeVisible();
    await expect(page.getByText("Works in any currency", { exact: true })).toBeVisible();

    await page.evaluate(() => document.fonts.ready);

    // Wait briefly so 3D canvas has a chance to initialize if WebGL is active
    await page.waitForTimeout(1200);

    // Interactive orb state buttons
    const onTrackBtn = page.getByRole("button", { name: "On track" });
    const nearLimitBtn = page.getByRole("button", { name: "Near limit" });
    const overBudgetBtn = page.getByRole("button", { name: "Over budget" });

    await expect(onTrackBtn).toHaveAttribute("aria-pressed", "true");
    await nearLimitBtn.click();
    await expect(nearLimitBtn).toHaveAttribute("aria-pressed", "true");
    await expect(onTrackBtn).toHaveAttribute("aria-pressed", "false");

    await overBudgetBtn.click();
    await expect(overBudgetBtn).toHaveAttribute("aria-pressed", "true");

    // Reset back to On track for hero screenshot comparison against Image 12
    await onTrackBtn.click();
    await expect(onTrackBtn).toHaveAttribute("aria-pressed", "true");
    await page.waitForTimeout(450);

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "phase3-hero-1280.png"),
      fullPage: false,
    });

    const overflow1280 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow1280).toBe(false);

    // 2. Tablet 768px
    await page.setViewportSize({ width: 768, height: 900 });
    await page.waitForTimeout(300);
    const overflow768 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow768).toBe(false);

    // 3. Mobile 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    await expect(page.getByTestId("mobile-hero-phone")).toBeVisible();
    const overflow390 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow390).toBe(false);

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "phase3-hero-390.png"),
      fullPage: false,
    });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("uses static fallback under prefers-reduced-motion", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Desktop reduced-motion check");

    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    const stage = page.getByTestId("hero-phone-stage");
    await expect(stage).toHaveAttribute("data-render-mode", "fallback");
    await expect(page.getByTestId("desktop-hero-fallback")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);

    // Orb state buttons still morph CSS orb smoothly
    await page.getByRole("button", { name: "Near limit" }).click();
    await expect(
      page.getByTestId("desktop-hero-fallback").locator('[data-orb-status="amber"]')
    ).toBeVisible();

    expect(consoleErrors).toEqual([]);
  });

  test("falls back cleanly when WebGL is disabled with zero errors", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Desktop WebGL-disabled check");

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.addInitScript(() => {
      const originalGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        contextId: string,
        options?: unknown
      ) {
        if (
          contextId === "webgl" ||
          contextId === "webgl2" ||
          contextId === "experimental-webgl"
        ) {
          return null;
        }
        return originalGetContext.call(
          this,
          contextId as "2d",
          options as CanvasRenderingContext2DSettings
        );
      } as typeof originalGetContext;
    });

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    const stage = page.getByTestId("hero-phone-stage");
    await expect(stage).toHaveAttribute("data-render-mode", "fallback");
    await expect(page.getByTestId("desktop-hero-fallback")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
