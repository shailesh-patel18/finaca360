import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/content/site";
import { buildWaitlistWelcomeEmail, type WelcomeEmailInput } from "./email-templates";

export interface EmailDispatchResult {
  sent: boolean;
  provider: "resend" | "gmail-smtp" | "skipped-test" | "unconfigured" | "error";
  error?: string;
}

function isAutomatedTestAddress(email: string): boolean {
  const lower = email.toLowerCase();
  return (
    process.env.NODE_ENV === "test" ||
    process.env.PLAYWRIGHT_TEST === "1" ||
    lower.endsWith("@example.com") ||
    lower.endsWith("@example.org") ||
    lower.endsWith("@spam.example")
  );
}

export async function sendWaitlistWelcomeEmail(
  input: WelcomeEmailInput
): Promise<EmailDispatchResult> {
  const rendered = buildWaitlistWelcomeEmail(input);

  if (isAutomatedTestAddress(input.email)) {
    return { sent: false, provider: "skipped-test" };
  }

  const fromHeader =
    process.env.EMAIL_FROM?.trim() || `Finaca360 <${SITE_CONFIG.contactEmail}>`;

  // Transport 1: Resend REST API (preferred when custom domain or verified sender is configured)
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromHeader,
          to: [input.email],
          reply_to: SITE_CONFIG.contactEmail,
          subject: rendered.subject,
          html: rendered.html,
          text: rendered.text,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!response.ok) {
        const errBody = await response.text();
        console.warn("[Finaca360 Mailer] Resend error:", response.status, errBody);
        return { sent: false, provider: "error", error: `Resend HTTP ${response.status}` };
      }
      return { sent: true, provider: "resend" };
    } catch (error) {
      const msg = error instanceof Error ? error.message : "unknown";
      console.warn("[Finaca360 Mailer] Resend dispatch failed:", msg);
      return { sent: false, provider: "error", error: msg };
    }
  }

  // Transport 2: Gmail SMTP via App Password (for finaca702@gmail.com)
  const gmailUser = process.env.GMAIL_USER?.trim() || SITE_CONFIG.contactEmail;
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "").trim();
  if (gmailUser && gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
        connectionTimeout: 5000,
        greetingTimeout: 5000,
        socketTimeout: 5000,
      });

      await transporter.sendMail({
        from: `Finaca360 <${gmailUser}>`,
        to: input.email,
        replyTo: SITE_CONFIG.contactEmail,
        subject: rendered.subject,
        html: rendered.html,
        text: rendered.text,
      });

      return { sent: true, provider: "gmail-smtp" };
    } catch (error) {
      const msg = error instanceof Error ? error.message : "unknown";
      console.warn("[Finaca360 Mailer] Gmail SMTP dispatch failed:", msg);
      return { sent: false, provider: "error", error: msg };
    }
  }

  console.info(
    `[Finaca360 Mailer] Welcome email queued in log-only mode for ${input.email} (set GMAIL_APP_PASSWORD or RESEND_API_KEY in .env.local to send live emails).`
  );
  return { sent: false, provider: "unconfigured" };
}
