import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/content/site";
import { sendWaitlistWelcomeEmail } from "@/lib/mailer";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { waitlistPainPatchSchema, waitlistSignupSchema } from "@/lib/validation";
import { generateReferralCode, getWaitlistStore } from "@/lib/waitlist-store";

export const runtime = "nodejs";

const MIN_HUMAN_SUBMIT_MS = 2000;

async function createUniqueReferralCode(): Promise<string> {
  const store = getWaitlistStore();
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generateReferralCode(8);
    const exists = await store.referralCodeExists(code);
    if (!exists) return code;
  }
  return generateReferralCode(8);
}

export async function POST(request: Request): Promise<NextResponse> {
  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);

  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again in a few minutes." },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSeconds),
        },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = waitlistSignupSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Please enter a valid email address.";
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot trap: reject silently without touching storage
  if (data.company && data.company.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      referralCode: generateReferralCode(8),
      position: 1,
    });
  }

  // Time trap: reject silently if submitted < 2s after load
  if (typeof data.loadedAt === "number" && Date.now() - data.loadedAt < MIN_HUMAN_SUBMIT_MS) {
    return NextResponse.json({
      ok: true,
      referralCode: generateReferralCode(8),
      position: 1,
    });
  }

  try {
    const store = getWaitlistStore();
    const existing = await store.findByEmail(data.email);

    if (existing) {
      const position = await store.getPosition(existing);
      return NextResponse.json({
        ok: true,
        referralCode: existing.referral_code,
        position,
        alreadyJoined: true,
        welcomeEmailSent: false,
      });
    }

    const referralCode = await createUniqueReferralCode();
    const { record, position } = await store.insert({
      email: data.email,
      referral_code: referralCode,
      referred_by: data.referredBy || null,
      utm_source: data.utmSource || null,
      utm_medium: data.utmMedium || null,
      utm_campaign: data.utmCampaign || null,
      landing_path: data.landingPath || null,
      referrer: data.referrer || null,
      device: data.device || null,
      locale: data.locale || null,
    });

    const originHeader = request.headers.get("origin");
    const resolvedSiteUrl =
      originHeader && !originHeader.includes("127.0.0.1") && !originHeader.includes("localhost")
        ? originHeader
        : SITE_CONFIG.url;

    const emailResult = await sendWaitlistWelcomeEmail({
      email: record.email,
      referralCode: record.referral_code,
      position,
      siteUrl: resolvedSiteUrl,
    });

    return NextResponse.json({
      ok: true,
      referralCode: record.referral_code,
      position,
      welcomeEmailSent: emailResult.sent,
    });
  } catch (error) {
    console.error("Waitlist submission error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json(
      { ok: false, error: "Unable to join the waitlist right now. Please try again." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request): Promise<NextResponse> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = waitlistPainPatchSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid vote option." }, { status: 400 });
  }

  try {
    const store = getWaitlistStore();
    await store.updatePrimaryPain(parsed.data.referralCode, parsed.data.primaryPain);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Waitlist poll update error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ ok: false, error: "Unable to save vote right now." }, { status: 500 });
  }
}
