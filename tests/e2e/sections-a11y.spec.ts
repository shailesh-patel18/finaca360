import path from "path";
import AxeBuilder from "@axe-core/playwright";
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

const SECTION_SHOTS = [
  { id: "problem", name: "phase4-problem" },
  { id: "how-it-works", name: "phase4-how-it-works" },
  { id: "features", name: "phase4-features" },
  { id: "privacy", name: "phase4-privacy" },
  { id: "pricing", name: "phase4-pricing" },
  { id: "faq", name: "phase4-faq" },
] as const;

test.describe("Phase 4 full page sections, interactions, accessibility, and responsive layout", () => {
  test("verifies headings, forbidden copy, pricing toggle, FAQ keyboard/mouse, axe-core, and 1280px screenshots", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Desktop full audit");

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // Verify all section headings
    const expectedHeadings = [
      "Get paid faster. Know what's safe to keep.",
      "Working hard shouldn't leave your bank empty.",
      "Clarity in 2 minutes.",
      "Everything that protects your profit.",
      "Read-only. Your money never moves.",
      "Start free. Upgrade when it pays for itself.",
      "Questions, answered.",
      "Be first to try Finaca.",
    ];
    for (const text of expectedHeadings) {
      await expect(page.getByRole("heading", { name: text })).toBeVisible();
    }

    // Verify forbidden copy/typos are absent everywhere
    const bodyText = await page.locator("body").innerText();
    for (const forbidden of [
      "₹",
      "₹68",
      "DTPs",
      "Transaries",
      "bank-grade",
      "256-bit",
      "fully secure",
      "100% secure",
      "Log in",
      "Sign in",
    ]) {
      expect(bodyText).not.toContain(forbidden);
    }

    // Scroll through each section to trigger Reveal animations, check nav links, and take 1280px screenshots
    for (const sec of SECTION_SHOTS) {
      const locator = page.locator(`section#${sec.id}`);
      await locator.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await locator.screenshot({ path: path.join(SCREENSHOT_DIR, `${sec.name}-1280.png`) });
    }

    // Check Pricing Monthly / Yearly toggle
    const plusAmount = page.getByTestId("pricing-amount-plus");
    await expect(plusAmount).toHaveText("$29");
    await page.getByRole("button", { name: /Yearly/i }).click();
    await expect(plusAmount).toHaveText("$249");
    await expect(page.getByTestId("pricing-amount-free")).toHaveText("$0");
    await page.getByRole("button", { name: "Monthly" }).click();
    await expect(plusAmount).toHaveText("$29");

    // Check FAQ accordion: first open by default, one open at a time, mouse + keyboard
    const faqButtons = page.locator("section#faq button[aria-expanded]");
    await expect(faqButtons).toHaveCount(6);
    await expect(faqButtons.nth(0)).toHaveAttribute("aria-expanded", "true");
    await expect(faqButtons.nth(1)).toHaveAttribute("aria-expanded", "false");

    // Mouse click opens 2nd and closes 1st
    await faqButtons.nth(1).click();
    await expect(faqButtons.nth(1)).toHaveAttribute("aria-expanded", "true");
    await expect(faqButtons.nth(0)).toHaveAttribute("aria-expanded", "false");

    // Keyboard Enter closes 2nd, Space opens 3rd
    await faqButtons.nth(1).press("Enter");
    await expect(faqButtons.nth(1)).toHaveAttribute("aria-expanded", "false");
    await faqButtons.nth(2).focus();
    await page.keyboard.press("Space");
    await expect(faqButtons.nth(2)).toHaveAttribute("aria-expanded", "true");

    // Reset 1st open for consistency
    await faqButtons.nth(0).click();

    // Verify FAQPage JSON-LD
    const faqLdJson = await page
      .locator('section#faq script[type="application/ld+json"]')
      .textContent();
    expect(faqLdJson).toBeTruthy();
    const parsedLd = JSON.parse(faqLdJson || "{}") as {
      "@type"?: string;
      mainEntity?: unknown[];
    };
    expect(parsedLd["@type"]).toBe("FAQPage");
    expect(parsedLd.mainEntity).toHaveLength(6);

    // Check responsive horizontal overflow across 360, 390, 768, 1280
    for (const width of [1280, 768, 390, 360]) {
      await page.setViewportSize({ width, height: 844 });
      await page.waitForTimeout(200);
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(hasOverflow, `Horizontal overflow detected at ${width}px`).toBe(false);
    }

    // Run axe-core full page accessibility scan at desktop 1280px
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(300);
    const axeResults = await new AxeBuilder({ page }).analyze();
    const severeViolations = axeResults.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical"
    );
    expect(severeViolations, JSON.stringify(severeViolations, null, 2)).toEqual([]);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("captures 390px mobile section screenshots and checks mobile axe-core", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "iphone-390", "Mobile section screenshots");

    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    for (const sec of SECTION_SHOTS) {
      const locator = page.locator(`section#${sec.id}`);
      await locator.scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      // Scroll through the bottom of tall mobile sections so all Reveal cards animate in before capture
      await page.evaluate((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          window.scrollBy(0, Math.max(0, rect.height - window.innerHeight + 120));
        }
      }, sec.id);
      await page.waitForTimeout(500);
      await locator.scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      await locator.screenshot({ path: path.join(SCREENSHOT_DIR, `${sec.name}-390.png`) });
    }

    const axeMobile = await new AxeBuilder({ page }).analyze();
    const severeMobile = axeMobile.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical"
    );
    expect(severeMobile, JSON.stringify(severeMobile, null, 2)).toEqual([]);

    expect(consoleErrors).toEqual([]);
  });
});
