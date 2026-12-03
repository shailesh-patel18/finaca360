import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Phase 6 Technical SEO, Metadata, Legal Pages, Security Headers & 404", () => {
  test("verifies homepage metadata, hreflang, OG/Twitter images, icons, manifest, JSON-LD, sitemap, robots, and security headers", async ({
    page,
    request,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Desktop full SEO & header check");

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    const homeResponse = await page.goto("/", { waitUntil: "networkidle" });
    expect(homeResponse?.status()).toBe(200);

    // Security headers
    const headers = homeResponse?.headers() ?? {};
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["content-security-policy"]).toContain("plausible.io");
    expect(headers["content-security-policy"]).toContain("supabase.co");

    // Language and metadata
    const htmlLang = await page.locator("html").getAttribute("lang");
    expect(htmlLang).toBe("en-US");

    const title = await page.title();
    expect(title).toBe("Finaca360: Proposal to Retainer Client Lifecycle App");
    expect(title.length).toBeLessThanOrEqual(60);

    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(description).toBeTruthy();
    expect((description ?? "").length).toBeLessThanOrEqual(155);
    expect(description?.toLowerCase()).toContain("freelancers");
    expect(description?.toLowerCase()).toContain("android app");
    expect(description?.toLowerCase()).toContain("early access");
    expect(description?.toLowerCase()).toContain("proposal");

    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    expect(canonical).toBeTruthy();

    const hreflangEnUs = await page
      .locator('link[rel="alternate"][hreflang="en-US"]')
      .getAttribute("href");
    const hreflangDefault = await page
      .locator('link[rel="alternate"][hreflang="x-default"]')
      .getAttribute("href");
    expect(hreflangEnUs).toBeTruthy();
    expect(hreflangDefault).toBeTruthy();

    await expect(page.locator('meta[name="viewport"]')).toHaveCount(1);
    expect(await page.locator('meta[name="theme-color"]').count()).toBeGreaterThanOrEqual(1);
    const robotsMeta = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robotsMeta).toContain("index");

    const manifestHref = await page
      .locator('link[rel="manifest"]')
      .getAttribute("href");
    expect(manifestHref).toBe("/manifest.webmanifest");

    const ogImage = await page
      .locator('meta[property="og:image"]')
      .getAttribute("content");
    const twitterCard = await page
      .locator('meta[name="twitter:card"]')
      .getAttribute("content");
    const twitterImage = await page
      .locator('meta[name="twitter:image"]')
      .getAttribute("content");
    expect(ogImage).toBeTruthy();
    expect(twitterCard).toBe("summary_large_image");
    expect(twitterImage).toBeTruthy();

    // JSON-LD parsing and validation
    const jsonLdScripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(jsonLdScripts.length).toBeGreaterThanOrEqual(4);

    const parsedSchemas = jsonLdScripts.map((raw) => JSON.parse(raw) as Record<string, unknown>);
    const schemaTypes = parsedSchemas.map((s) => s["@type"]);
    expect(schemaTypes).toContain("Organization");
    expect(schemaTypes).toContain("WebSite");
    expect(schemaTypes).toContain("SoftwareApplication");
    expect(schemaTypes).toContain("FAQPage");

    const softwareApp = parsedSchemas.find((s) => s["@type"] === "SoftwareApplication");
    expect(softwareApp?.applicationCategory).toBe("BusinessApplication");
    expect(softwareApp?.operatingSystem).toBe("Android");
    expect(Array.isArray(softwareApp?.offers)).toBe(true);
    expect((softwareApp?.offers as unknown[]).length).toBeGreaterThanOrEqual(2);

    const faqPage = parsedSchemas.find((s) => s["@type"] === "FAQPage");
    expect(Array.isArray(faqPage?.mainEntity)).toBe(true);
    expect((faqPage?.mainEntity as unknown[]).length).toBe(8);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("verifies OG/Twitter images, icons, manifest, sitemap, robots, and /design-system noindex", async ({
    page,
    request,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Asset, sitemap & robots check");

    const manifestRes = await request.get("/manifest.webmanifest");
    expect(manifestRes.status()).toBe(200);
    const manifestJson = (await manifestRes.json()) as { short_name?: string; lang?: string };
    expect(manifestJson.short_name).toBe("Finaca360");
    expect(manifestJson.lang).toBe("en-US");

    const ogImgRes = await request.get("/opengraph-image");
    expect(ogImgRes.status()).toBe(200);
    expect(ogImgRes.headers()["content-type"]).toContain("image/png");

    const twImgRes = await request.get("/twitter-image");
    expect(twImgRes.status()).toBe(200);
    expect(twImgRes.headers()["content-type"]).toContain("image/png");

    const iconSvgRes = await request.get("/icon.svg");
    expect(iconSvgRes.status()).toBe(200);
    const iconPngRes = await request.get("/icon");
    expect(iconPngRes.status()).toBe(200);
    const appleIconRes = await request.get("/apple-icon");
    expect(appleIconRes.status()).toBe(200);

    // Sitemap.xml
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("/c/demo");
    expect(sitemapText).toContain("/about");
    expect(sitemapText).toContain("/privacy");
    expect(sitemapText).toContain("/terms");
    expect(sitemapText).not.toContain("/admin");
    expect(sitemapText).not.toContain("/design-system");

    // Robots.txt
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("/admin");
    expect(robotsText).toContain("/design-system");
    expect(robotsText).toContain("sitemap.xml");

    // /design-system must be noindex
    await page.goto("/design-system", { waitUntil: "networkidle" });
    const dsRobots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(dsRobots).toContain("noindex");
  });

  test("verifies /privacy, /terms, /about, /contact, and custom 404 with axe-core a11y pass", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop-1440", "Subpage & a11y verification");

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    const contentRoutes = [
      { path: "/privacy", expectedText: "This is a pre-launch policy" },
      { path: "/terms", expectedText: "This is a pre-launch policy" },
      {
        path: "/about",
        expectedText: "Built to end client chaos from proposal to repeat business.",
      },
      { path: "/c/demo", expectedText: "Q4 Brand & Webflow Sprint" },
      { path: "/contact", expectedText: "Get in touch with Finaca360" },
    ];

    for (const route of contentRoutes) {
      const response = await page.goto(route.path, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      await expect(page.getByText(route.expectedText).first()).toBeVisible();

      const bodyText = (await page.locator("body").innerText()).toLowerCase();
      expect(bodyText).not.toContain("bank-grade");
      expect(bodyText).not.toContain("256-bit");
      expect(bodyText).not.toContain("100% secure");
      expect(bodyText).not.toContain("fully secure");
      expect(bodyText).not.toContain("lorem ipsum");

      // Check mailto contact link exists on all secondary pages
      await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();

      const axe = await new AxeBuilder({ page }).analyze();
      const seriousOrCritical = axe.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical"
      );
      expect(seriousOrCritical).toEqual([]);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);

    // Custom 404 returns HTTP 404 and passes axe
    const notFoundResponse = await page.goto("/missing-finaca-page-check", {
      waitUntil: "networkidle",
    });
    expect(notFoundResponse?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "This page took a wrong turn." })
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to home" })).toBeVisible();

    const axe404 = await new AxeBuilder({ page }).analyze();
    const serious404 = axe404.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical"
    );
    expect(serious404).toEqual([]);

    // Filter out Chromium's expected 404 resource log for the intentionally missing route
    const unexpected404ConsoleErrors = consoleErrors.filter(
      (msg) => !msg.includes("404 (Not Found)")
    );
    expect(unexpected404ConsoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
