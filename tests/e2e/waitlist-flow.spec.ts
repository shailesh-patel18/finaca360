import fs from "fs";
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
const WAITLIST_FILE = path.join(process.cwd(), ".data", "waitlist.json");
const ADMIN_KEY = process.env.ADMIN_KEY || "finaca-e2e-admin-key";

interface StoredRow {
  email: string;
  referral_code: string;
  referred_by: string | null;
  utm_source: string | null;
  primary_pain?: string | null;
}

function readWaitlistRows(): StoredRow[] {
  if (!fs.existsSync(WAITLIST_FILE)) return [];
  return JSON.parse(fs.readFileSync(WAITLIST_FILE, "utf8")) as StoredRow[];
}

test.describe.serial("Phase 5 Waitlist Flow, API, Share, Mobile Sheet & Admin Stats", () => {
  test.beforeAll(() => {
    if (fs.existsSync(WAITLIST_FILE)) {
      fs.unlinkSync(WAITLIST_FILE);
    }
  });

  test("(a)(b)(c)(i) Hero modal submit, validation error, idempotent duplicate, and share panel copy link", async ({
    page,
    context,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Desktop modal flow");

    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // Screenshot Final CTA section on desktop (Image 4 comparison)
    const joinSection = page.locator("section#join");
    await joinSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await joinSection.screenshot({ path: path.join(SCREENSHOT_DIR, "phase5-final-cta-1280.png") });

    // Scroll back to Hero and ensure >2s elapsed for human time-trap
    await page.locator("section#hero").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2100);

    // Open Hero waitlist modal
    await page.locator("section#hero").getByRole("button", { name: "Join early access" }).click();
    const modal = page.getByTestId("desktop-waitlist-modal");
    await expect(modal).toBeVisible();

    // (c) Invalid email shows inline error
    await page.locator("#modal-waitlist-email").fill("not-an-email");
    await modal.getByRole("button", { name: "Join early access" }).click();
    await expect(modal.getByRole("alert")).toContainText("valid email");

    // (a) Valid email submits and opens SuccessModal
    const testEmail = "Alice@Example.com";
    await page.locator("#modal-waitlist-email").fill(testEmail);
    await page.locator("#modal-waitlist-email").press("Enter");

    const successModal = page.getByTestId("waitlist-success-modal");
    await expect(successModal).toBeVisible({ timeout: 45_000 });
    await expect(
      successModal.getByRole("heading", { name: "You're on the Android early-access list!" })
    ).toBeVisible();

    // Screenshot Success Modal
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "phase5-success-modal-1280.png") });

    // Confirm discovery poll vote persists
    await successModal.getByRole("button", { name: "Pay-to-unlock file delivery" }).click();
    await expect(
      successModal.getByText("Vote saved. This helps prioritize the Android build!")
    ).toBeVisible();

    // Confirm data saved in storage (normalized lowercase + primary_pain)
    await expect
      .poll(() => readWaitlistRows()[0]?.primary_pain)
      .toBe("unpaid-files");
    const rowsAfterFirst = readWaitlistRows();
    expect(rowsAfterFirst).toHaveLength(1);
    expect(rowsAfterFirst[0]?.email).toBe("alice@example.com");
    const aliceReferralCode = rowsAfterFirst[0]?.referral_code;
    expect(aliceReferralCode).toMatch(/^[A-Z0-9]{8}$/);

    // (i) Share panel + Copy link works
    await successModal.getByRole("button", { name: "Share referral link" }).click();
    const sharePanel = successModal.getByTestId("share-fallback-panel");
    await expect(sharePanel).toBeVisible();
    await expect(sharePanel.getByLabel("Your referral link")).toHaveValue(
      new RegExp(`\\/\\?ref=${aliceReferralCode}$`)
    );
    await sharePanel.getByRole("button", { name: "Copy link" }).click();
    await expect(sharePanel.getByRole("button", { name: "Copied!" })).toBeVisible();
    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardText).toContain(`/?ref=${aliceReferralCode}`);

    // Close success modal via Done button
    await successModal.getByRole("button", { name: "Done" }).click();
    await expect(successModal).toBeHidden();

    // (b) Same email submitted again in Final CTA -> still succeeds, no duplicate row
    await joinSection.scrollIntoViewIfNeeded();
    await page.locator("#waitlist-email").fill("alice@example.com");
    await joinSection.getByRole("button", { name: "Join early access" }).click();
    await expect(successModal).toBeVisible({ timeout: 45_000 });
    expect(readWaitlistRows()).toHaveLength(1);

    await successModal.getByRole("button", { name: "Done" }).click();
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("(d)(e) Honeypot silent rejection, time-trap rejection, and 6-request 429 rate limit", async ({
    request,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "API security checks run once");

    const countBefore = readWaitlistRows().length;

    // (d) Honeypot filled -> 200 ok silently, no row written
    const honeypotRes = await request.post("/api/waitlist", {
      headers: { "x-forwarded-for": "198.51.100.10" },
      data: {
        email: "bot@spam.example",
        company: "Bot Corp",
        loadedAt: Date.now() - 5000,
      },
    });
    expect(honeypotRes.status()).toBe(200);
    const honeypotBody = (await honeypotRes.json()) as { ok: boolean };
    expect(honeypotBody.ok).toBe(true);
    expect(readWaitlistRows()).toHaveLength(countBefore);

    // Time-trap (< 2s) -> 200 ok silently, no row written
    const fastRes = await request.post("/api/waitlist", {
      headers: { "x-forwarded-for": "198.51.100.11" },
      data: {
        email: "fastbot@spam.example",
        company: "",
        loadedAt: Date.now() - 250,
      },
    });
    expect(fastRes.status()).toBe(200);
    expect(readWaitlistRows()).toHaveLength(countBefore);

    // (e) 6 fast requests from one IP -> 6th returns 429
    const testIp = "198.51.100.99";
    for (let i = 0; i < 5; i++) {
      const res = await request.post("/api/waitlist", {
        headers: { "x-forwarded-for": testIp },
        data: { email: "alice@example.com", loadedAt: Date.now() - 5000 },
      });
      expect(res.status()).toBe(200);
    }

    const sixthRes = await request.post("/api/waitlist", {
      headers: { "x-forwarded-for": testIp },
      data: { email: "alice@example.com", loadedAt: Date.now() - 5000 },
    });
    expect(sixthRes.status()).toBe(429);
  });

  test("(f) Referral ?ref=ABC123&utm_source=test is captured and stored", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Desktop attribution flow");

    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/?ref=ABC123&utm_source=test", { waitUntil: "networkidle" });
    await page.waitForTimeout(2100);

    await page.locator("section#hero").getByRole("button", { name: "Join early access" }).click();
    await page.locator("#modal-waitlist-email").fill("referred@example.com");
    await page.getByTestId("desktop-waitlist-modal").getByRole("button", { name: "Join early access" }).click();

    await expect(page.getByTestId("waitlist-success-modal")).toBeVisible({ timeout: 45_000 });

    const rows = readWaitlistRows();
    const referredRow = rows.find((r) => r.email === "referred@example.com");
    expect(referredRow).toBeDefined();
    expect(referredRow?.referred_by).toBe("ABC123");
    expect(referredRow?.utm_source).toBe("test");
    expect(consoleErrors).toEqual([]);
  });

  test("(g) Mobile waitlist bottom sheet flow at 390px", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "iphone-390", "Mobile bottom sheet flow");

    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(2100);

    await page.locator("section#hero").getByRole("button", { name: "Join early access" }).click();
    const sheet = page.getByTestId("mobile-waitlist-sheet");
    await expect(sheet).toBeVisible();
    await expect(sheet.getByText("Get 3 months of Finaca360 Pro free.")).toBeVisible();

    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "phase5-mobile-sheet-390.png") });

    await page.locator("#modal-waitlist-email").fill("mobile@example.com");
    await sheet.getByRole("button", { name: "Join early access" }).click();

    const successModal = page.getByTestId("waitlist-success-modal");
    await expect(successModal).toBeVisible({ timeout: 45_000 });

    const rows = readWaitlistRows();
    expect(rows.some((r) => r.email === "mobile@example.com")).toBe(true);
    expect(consoleErrors).toEqual([]);
  });

  test("(h) /admin/stats returns 404 without key and shows accurate counts & CSV export with key", async ({
    page,
    request,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Admin stats verification");

    // Without key -> 404
    const noKeyRes = await request.get("/admin/stats");
    expect(noKeyRes.status()).toBe(404);

    // Wrong key -> 404
    const wrongKeyRes = await request.get("/admin/stats?key=wrong-key");
    expect(wrongKeyRes.status()).toBe(404);

    // Export without key -> 404
    const exportNoKey = await request.get("/api/admin/export");
    expect(exportNoKey.status()).toBe(404);

    // With valid key -> 200 and accurate counts
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/admin/stats?key=${encodeURIComponent(ADMIN_KEY)}`, {
      waitUntil: "networkidle",
    });

    const robotsMeta = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robotsMeta).toContain("noindex");

    const rows = readWaitlistRows();
    await expect(page.getByTestId("admin-total-signups")).toHaveText(String(rows.length));
    await expect(page.getByText("ABC123")).toBeVisible();
    await expect(page.getByText("test", { exact: true })).toBeVisible();

    // CSV export works with valid key
    const csvRes = await request.get(`/api/admin/export?key=${encodeURIComponent(ADMIN_KEY)}`);
    expect(csvRes.status()).toBe(200);
    const csvText = await csvRes.text();
    expect(csvText).toContain("email,referral_code,referred_by,utm_source");
    expect(csvText).toContain("alice@example.com");
    expect(csvText).toContain("referred@example.com");
  });
});
