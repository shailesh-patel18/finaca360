import fs from "fs";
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

const EXPECTED_HEADINGS = [
  "Send 1 link. Get approved, paid, and protected.",
  "Boring PDFs get ghosted. Unpaid files get chased for weeks.",
  "Build a client link & see how Finaca360 unlocks paid files.",
  "4 simple steps from WhatsApp chat to unlocked delivery.",
  "Zero bank APIs. Zero tax bloat. Pure deal speed.",
  "Faster than desktop CRMs. Safer than Google Drive.",
  "Zero bank logins. Zero money touched.",
  "Validating simple, fast tools before writing bloated code.",
  "Simple pricing when the Android app launches.",
  "Questions, answered.",
  "Help unlock the Finaca360 Android launch.",
] as const;

const FORBIDDEN_PATTERNS = [
  /lorem/i,
  /\bTODO\b/,
  /\bFIXME\b/,
  /₹/,
  /₹68/,
  /\bDTPs\b/,
  /Transaries/i,
  /bank-grade/i,
  /256-bit/i,
  /fully secure/i,
  /100% secure/i,
  /\bLog in\b/i,
  /\bSign in\b/i,
  /—/,
  /–/,
] as const;

test.describe("Phase 7 Cross-Device Ruthless QA Suite (1440 / 820 / 390 / 360)", () => {
  test("smoke, navigation/menu, pricing, FAQ, modal focus trap, zero console warnings/network errors, and overflow across all devices", async ({
    page,
  }, testInfo) => {
    const consoleIssues: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error" || msg.type() === "warning") {
        const text = msg.text();
        // Ignore headless Chromium SwiftShader ANGLE OpenGL driver ReadPixels notices
        if (text.includes("GL Driver Message") && text.includes("ReadPixels")) {
          return;
        }
        consoleIssues.push(`[${msg.type()}] ${text}`);
      }
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("response", (res) => {
      if (res.status() >= 400) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // 1. All section headings visible
    for (const heading of EXPECTED_HEADINGS) {
      await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    }

    // 2. Zero forbidden strings in rendered text
    const bodyText = await page.locator("body").innerText();
    for (const pattern of FORBIDDEN_PATTERNS) {
      expect(bodyText, `Forbidden copy matched ${pattern}`).not.toMatch(pattern);
    }

    // 3. No horizontal overflow on landing page
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow, `Horizontal overflow on ${testInfo.project.name}`).toBe(false);

    // 4. Responsive Navigation & Mobile Menu check
    const width = page.viewportSize()?.width ?? 1440;
    if (width >= 1024) {
      await page.getByRole("link", { name: "Features" }).first().click();
      await page.waitForTimeout(300);
    } else {
      const hamburger = page.getByRole("button", { name: "Open navigation menu" });
      await expect(hamburger).toBeVisible();
      await hamburger.click();
      const mobileDialog = page.getByRole("dialog", { name: "Mobile navigation" });
      await expect(mobileDialog).toBeVisible();
      await page.keyboard.press("Tab");
      expect(await mobileDialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
      await page.keyboard.press("Escape");
      await expect(mobileDialog).toBeHidden();
    }

    // 5. Pricing toggle works on every device
    const plusPrice = page.getByTestId("pricing-amount-plus");
    await plusPrice.scrollIntoViewIfNeeded();
    await expect(plusPrice).toHaveText("$19");
    await page.getByRole("button", { name: /Yearly/i }).click();
    await expect(plusPrice).toHaveText("$149");
    await page.getByRole("button", { name: "Monthly" }).click();
    await expect(plusPrice).toHaveText("$19");

    // 6. FAQ accordion works on every device
    const faqButtons = page.locator("section#faq button[aria-expanded]");
    await faqButtons.nth(0).scrollIntoViewIfNeeded();
    await expect(faqButtons.nth(0)).toHaveAttribute("aria-expanded", "true");
    await faqButtons.nth(1).click();
    await expect(faqButtons.nth(1)).toHaveAttribute("aria-expanded", "true");
    await expect(faqButtons.nth(0)).toHaveAttribute("aria-expanded", "false");

    // 7. Waitlist Modal / Sheet opens from Hero, validates invalid email, traps Tab, closes on Escape
    await page.locator("section#hero").scrollIntoViewIfNeeded();
    await page.locator("section#hero").getByRole("button", { name: "Join early access" }).click();
    const dialogTestId = width < 768 ? "mobile-waitlist-sheet" : "desktop-waitlist-modal";
    const dialog = page.getByTestId(dialogTestId);
    await expect(dialog).toBeVisible();

    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("Tab");
      const inside = await dialog.evaluate((el) => el.contains(document.activeElement));
      expect(inside, `Tab focus escaped modal on ${testInfo.project.name}`).toBe(true);
    }

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    expect(failedResponses, `Failed network responses on ${testInfo.project.name}`).toEqual([]);
    expect(consoleIssues, `Console errors/warnings on ${testInfo.project.name}`).toEqual([]);
    expect(pageErrors, `Uncaught page errors on ${testInfo.project.name}`).toEqual([]);
  });

  test("crawls all internal links and checks footer actions cleanly", async ({
    page,
    request,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Internal link crawler runs on desktop");

    await page.goto("/", { waitUntil: "networkidle" });

    // Every internal link across homepage + footer must resolve HTTP 200
    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll("a[href]")).map((a) => a.getAttribute("href") || "")
    );
    expect(hrefs.length).toBeGreaterThan(5);

    const internalRoutes = new Set<string>(["/", "/about", "/privacy", "/terms", "/contact"]);
    for (const href of hrefs) {
      if (href.startsWith("/") && !href.startsWith("/#")) {
        internalRoutes.add(href.split("#")[0] || "/");
      }
      if (href.startsWith("/#") || href.startsWith("#")) {
        const hash = href.replace(/^\/?#/, "");
        if (hash.length > 0) {
          const exists = await page.evaluate((id) => Boolean(document.getElementById(id)), hash);
          expect(exists, `Anchor #${hash} target missing in DOM`).toBe(true);
        }
      }
    }

    for (const route of Array.from(internalRoutes)) {
      const res = await request.get(route);
      expect(res.status(), `Route ${route} returned non-200`).toBe(200);
    }

    // Contact mailto exists cleanly
    const mailtoCount = await page.locator('footer a[href^="mailto:"]').count();
    expect(mailtoCount).toBeGreaterThanOrEqual(1);
  });

  test("captures full-page visual QA screenshots across 360, 390, 768, 1024, 1280, 1536", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Full breakpoint screenshots");
    test.setTimeout(180_000);

    const widths = [360, 390, 768, 1024, 1280, 1536] as const;

    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      // Scroll smoothly down the page so all Reveal blocks become visible before full-page screenshot
      const scrollHeight = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y <= scrollHeight; y += 600) {
        await page.evaluate((pos) => window.scrollTo(0, pos), y);
        await page.waitForTimeout(80);
      }
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(350);
      await expect(page.locator('[data-revealed="false"]')).toHaveCount(0);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(250);

      // Expand viewport height only for full-page screenshot capture so content-visibility:auto sections paint into the capture
      const captureHeight = await page.evaluate(() => document.body.scrollHeight);
      await page.setViewportSize({ width, height: Math.min(captureHeight, 8000) });
      await page.waitForTimeout(200);

      // Verify zero horizontal overflow and no text clipping on primary headings/buttons
      const layoutIssues = await page.evaluate(() => {
        const issues: string[] = [];
        if (document.documentElement.scrollWidth > document.documentElement.clientWidth) {
          issues.push(
            `Horizontal overflow: scrollWidth=${document.documentElement.scrollWidth} > clientWidth=${document.documentElement.clientWidth}`
          );
        }
        const headings = document.querySelectorAll("h1, h2, h3, button, a");
        headings.forEach((el) => {
          if (el.classList.contains("sr-only")) return;
          const style = window.getComputedStyle(el);
          if (style.overflowX === "hidden" && el.scrollWidth > el.clientWidth + 4) {
            issues.push(`Clipped element (${el.tagName}): "${el.textContent?.trim().slice(0, 40)}"`);
          }
        });
        return issues;
      });
      expect(layoutIssues, `Visual layout issues at ${width}px`).toEqual([]);

      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `qa-full-${width}.png`),
        fullPage: true,
      });
    }
  });

  test("exports comprehensive axe-core accessibility report to docs/reports/axe-report.json", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Axe report export");
    test.setTimeout(120_000);

    // Export full axe report to docs/reports/axe-report.json
    const axeSummary: Record<string, unknown> = {};
    for (const vp of [
      { label: "desktop_1440", width: 1440, height: 900, url: "/" },
      { label: "mobile_390", width: 390, height: 844, url: "/" },
      { label: "privacy", width: 1280, height: 800, url: "/privacy" },
      { label: "terms", width: 1280, height: 800, url: "/terms" },
      { label: "about", width: 1280, height: 800, url: "/about" },
      { label: "contact", width: 1280, height: 800, url: "/contact" },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(vp.url, { waitUntil: "networkidle" });
      await page.waitForTimeout(300);

      const res = await new AxeBuilder({ page }).analyze();
      const seriousOrCritical = res.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical"
      );
      expect(seriousOrCritical, `Axe violations on ${vp.label}`).toEqual([]);

      axeSummary[vp.label] = {
        url: vp.url,
        viewport: `${vp.width}x${vp.height}`,
        passesCount: res.passes.length,
        violationsCount: res.violations.length,
        seriousOrCriticalCount: seriousOrCritical.length,
        violations: res.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.length,
        })),
      };
    }

    const reportDir = path.join(process.cwd(), "docs", "reports");
    fs.mkdirSync(reportDir, { recursive: true });
    fs.writeFileSync(
      path.join(reportDir, "axe-report.json"),
      JSON.stringify(
        {
          generatedAt: new Date().toISOString(),
          summary: "0 serious or critical accessibility violations across all audited routes and viewports.",
          audits: axeSummary,
        },
        null,
        2
      ),
      "utf8"
    );
  });
});
