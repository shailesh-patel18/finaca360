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

test.describe("Design system verification", () => {
  test("renders /design-system, matches brief tokens, and has no console errors", async ({
    page,
  }, testInfo) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    await page.goto("/design-system", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // Confirm noindex meta tag
    const robotsMeta = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robotsMeta).toContain("noindex");

    // Confirm core primitives render
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const primaryBtn = page.getByRole("button", { name: "Primary Cobalt" });
    await expect(primaryBtn).toBeVisible();
    await expect(page.getByText("ON TRACK")).toBeVisible();

    // Verify key design tokens via computed styles
    const primaryBtnStyles = await primaryBtn.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return {
        backgroundColor: style.backgroundColor,
        color: style.color,
        borderRadius: style.borderRadius,
      };
    });
    expect(primaryBtnStyles.backgroundColor).toBe("rgb(6, 41, 182)");
    expect(primaryBtnStyles.color).toBe("rgb(255, 255, 255)");
    expect(primaryBtnStyles.borderRadius).toBe("999px");

    const inputStyles = await page.getByLabel("Waitlist email").evaluate((el) => {
      const style = window.getComputedStyle(el);
      return { borderRadius: style.borderRadius };
    });
    expect(inputStyles.borderRadius).toBe("14px");

    const iceSectionBg = await page
      .locator('section[data-tone="ice"]')
      .first()
      .evaluate((el) => window.getComputedStyle(el).backgroundColor);
    expect(iceSectionBg).toBe("rgb(245, 248, 255)");

    const navySectionBg = await page
      .locator('section[data-tone="navy"]')
      .first()
      .evaluate((el) => window.getComputedStyle(el).backgroundColor);
    expect(navySectionBg).toBe("rgb(6, 19, 51)");

    // Verify no horizontal overflow
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);

    // Save screenshots at 390px and 1280px
    const viewportWidth = page.viewportSize()?.width ?? 1280;
    const filename =
      viewportWidth <= 400 ? "design-system-390.png" : `design-system-${viewportWidth}.png`;
    await page.evaluate(
      () => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
    );
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, filename),
      fullPage: true,
      animations: "disabled",
    });
    await testInfo.attach(filename, {
      path: path.join(SCREENSHOT_DIR, filename),
      contentType: "image/png",
    });

    // Verify zero console/page errors
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
