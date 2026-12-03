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

test.describe("Phase 2 layout shell, navigation, mobile menu, and footer", () => {
  test("desktop nav scrolls to sections, header blurs on scroll, and footer renders cleanly", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Desktop-only assertions");

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // Skip link exists and targets #main
    const skipLink = page.getByRole("link", { name: "Skip to content" });
    await expect(skipLink).toHaveAttribute("href", "#main");
    await expect(page.locator("main#main")).toBeVisible();

    // Header starts transparent at scrollY = 0
    const header = page.locator("header");
    await expect(header).toHaveAttribute("data-scrolled", "false");
    const initialBg = await header.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(initialBg).toBe("rgba(0, 0, 0, 0)");

    // Screenshot desktop header at top
    await header.screenshot({ path: path.join(SCREENSHOT_DIR, "phase2-header-1280.png") });

    // Nav links scroll to their target sections
    const navLinks = [
      { label: "Live demo", id: "demo" },
      { label: "5-stage flow", id: "how-it-works" },
      { label: "Templates", id: "features" },
      { label: "About", id: "about" },
      { label: "Pricing", id: "pricing" },
      { label: "FAQ", id: "faq" },
    ];

    for (const item of navLinks) {
      await page
        .getByRole("navigation", { name: "Primary navigation" })
        .getByRole("link", { name: item.label })
        .click();

      await expect
        .poll(async () => {
          const top = await page
            .locator(`section#${item.id}`)
            .evaluate((el) => Math.abs(el.getBoundingClientRect().top));
          return top;
        })
        .toBeLessThan(140);
    }

    // Header becomes cream with blur after scrolling > 16px
    await expect(header).toHaveAttribute("data-scrolled", "true");
    const scrolledBg = await header.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(scrolledBg).not.toBe("rgba(0, 0, 0, 0)");

    // Header CTA opens desktop waitlist modal and focuses #modal-waitlist-email
    await header.getByRole("button", { name: "Join early access" }).click();
    const waitlistDialog = page.getByTestId("desktop-waitlist-modal");
    await expect(waitlistDialog).toBeVisible();
    await expect(page.locator("#modal-waitlist-email")).toBeFocused({ timeout: 3000 });
    await page.keyboard.press("Escape");
    await expect(waitlistDialog).toBeHidden();

    // Footer landmarks, columns, social icons, copyright
    const footer = page.locator("footer");
    await footer.scrollIntoViewIfNeeded();
    await expect(footer.getByText("One link from first proposal to repeat retainer.")).toBeVisible();
    await expect(footer.getByText("© 2026 Finaca360. All rights reserved.")).toBeVisible();
    await expect(footer.getByRole("link", { name: "Finaca360 on YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@Finaca-b9i"
    );
    await expect(footer.getByRole("link", { name: "Finaca360 on Facebook" })).toHaveAttribute(
      "href",
      "https://www.facebook.com/profile.php?id=61597214665933"
    );
    await expect(footer.getByRole("link", { name: "Finaca360 on Instagram" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/finaca.official/"
    );

    await footer.screenshot({ path: path.join(SCREENSHOT_DIR, "phase2-footer-1280.png") });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("mobile hamburger menu traps focus, closes with Escape, and has no overflow at 360px", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "iphone-390", "Mobile-only assertions");

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // No horizontal scroll at 360px
    const overflow360 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow360).toBe(false);

    // Check 390px for screenshots
    await page.setViewportSize({ width: 390, height: 844 });
    const header = page.locator("header");
    await header.screenshot({ path: path.join(SCREENSHOT_DIR, "phase2-header-390.png") });

    // Open mobile menu
    const hamburger = page.getByRole("button", { name: "Open navigation menu" });
    await expect(hamburger).toHaveAttribute("aria-expanded", "false");
    await hamburger.click();
    await expect(hamburger).toHaveAttribute("aria-expanded", "true");

    const dialog = page.getByRole("dialog", { name: "Mobile navigation" });
    await expect(dialog).toBeVisible();

    // Body scroll lock while open
    const bodyOverflowOpen = await page.evaluate(() => document.body.style.overflow);
    expect(bodyOverflowOpen).toBe("hidden");

    // Screenshot mobile menu overlay at 390px
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "phase2-mobile-menu-390.png") });

    // Focus trap: cycle Tab through all items and verify focus stays inside dialog
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press("Tab");
      const insideDialog = await dialog.evaluate((el) => el.contains(document.activeElement));
      expect(insideDialog).toBe(true);
    }

    // Escape closes mobile menu and returns focus to hamburger
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(hamburger).toHaveAttribute("aria-expanded", "false");
    await expect(hamburger).toBeFocused();

    // Body scroll lock released
    const bodyOverflowClosed = await page.evaluate(() => document.body.style.overflow);
    expect(bodyOverflowClosed).not.toBe("hidden");

    // Footer screenshot at 390px
    const footer = page.locator("footer");
    await footer.scrollIntoViewIfNeeded();
    await footer.screenshot({ path: path.join(SCREENSHOT_DIR, "phase2-footer-390.png") });

    const overflow390 = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow390).toBe(false);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
