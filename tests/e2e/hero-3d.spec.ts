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

test.describe("Hero Workspace, Scenario Switcher, and Trust Strip", () => {
  test("renders hero & trust strip cleanly across 390, 768, 1280 and switches live scenarios", async ({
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

    const h1 = page.getByRole("heading", {
      level: 1,
      name: "From first proposal to repeat retainer in one simple link.",
    });
    await expect(h1).toBeVisible();

    const trustStrip = page.getByLabel("Key privacy and product guarantees");
    await expect(
      trustStrip.getByText("30-second template setup", { exact: true })
    ).toBeVisible();
    await expect(
      trustStrip.getByText("Client needs zero login", { exact: true })
    ).toBeVisible();
    await expect(
      trustStrip.getByText("Works in any industry", { exact: true })
    ).toBeVisible();
    await expect(
      trustStrip.getByText("Zero bank logins or tax setup", { exact: true })
    ).toBeVisible();

    await expect(page.locator("section#hero").getByTestId("live-waitlist-counter")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    // Interactive workspace scenario switcher
    const safeAmount = page.getByTestId("hero-safe-amount");
    const openedRadio = page.getByRole("radio", { name: "1. Proposal Opened" });
    const midRadio = page.getByRole("radio", { name: "3. Mid-Project Live" });
    const retainerRadio = page.getByRole("radio", { name: "5. Maintenance Retainer" });

    await expect(openedRadio).toHaveAttribute("aria-checked", "true");
    await expect(safeAmount).toHaveText("Stage 1 · Proposal");

    await midRadio.click();
    await expect(midRadio).toHaveAttribute("aria-checked", "true");
    await expect(safeAmount).toHaveText("Stage 3 · Mid-Project");

    await retainerRadio.click();
    await expect(retainerRadio).toHaveAttribute("aria-checked", "true");
    await expect(safeAmount).toHaveText("Stage 5 · Maintenance");

    await openedRadio.click();
    await page.waitForTimeout(300);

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
    await page.waitForTimeout(250);
    const overflow768 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow768).toBe(false);

    // 3. Mobile 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(250);
    await expect(page.getByTestId("hero-workspace-preview")).toBeVisible();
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

  test("renders cleanly under prefers-reduced-motion with zero WebGL weight", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Desktop reduced-motion check");

    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    await expect(page.getByTestId("hero-workspace-preview")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);

    await page.getByRole("radio", { name: "3. Mid-Project Live" }).click();
    await expect(page.getByTestId("hero-safe-amount")).toHaveText("Stage 3 · Mid-Project");

    expect(consoleErrors).toEqual([]);
  });
});
