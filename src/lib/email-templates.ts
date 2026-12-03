import { SITE_CONFIG } from "@/content/site";

export interface WelcomeEmailInput {
  email: string;
  referralCode: string;
  position: number;
  siteUrl?: string;
}

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function buildWaitlistWelcomeEmail({
  email,
  referralCode,
  position,
  siteUrl = SITE_CONFIG.url,
}: WelcomeEmailInput): RenderedEmail {
  const baseUrl = siteUrl.replace(/\/$/, "");
  const referralUrl = `${baseUrl}/?ref=${encodeURIComponent(referralCode)}`;
  const demoUrl = `${baseUrl}/#demo`;
  const unsubMailto = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    "Unsubscribe from Finaca360 waitlist"
  )}&body=${encodeURIComponent(`Please remove ${email} from the Finaca360 waitlist.`)}`;

  const safePosition = escapeHtml(`#${position}`);
  const safeReferralUrl = escapeHtml(referralUrl);
  const safeDemoUrl = escapeHtml(demoUrl);
  const safeEmail = escapeHtml(email);
  const safeContact = escapeHtml(SITE_CONFIG.contactEmail);
  const safeUnsubMailto = escapeHtml(unsubMailto);

  const subject = `You're on the Finaca360 waitlist (#${position}) · 3 months of Pro reserved`;

  const text = [
    `Finaca360 · Get paid on time. Know what's safe to keep.`,
    ``,
    `Welcome aboard! Your spot (${`#${position}`}) is confirmed.`,
    `Early-access reward: 3 months of Finaca360 Pro free ($87 value) will be applied to ${email} at launch.`,
    ``,
    `What Finaca360 automates for you:`,
    `* Polite automated late-invoice reminders (Day 3 / Day 14 / Day 30)`,
    `* Daily Safe-to-Keep balance after your chosen tax % reserve and upcoming bills`,
    `* 1-tap Work vs. Personal split without changing your bank`,
    `* Hidden card, FX, and forgotten SaaS fee alerts`,
    ``,
    `Try the interactive Safe-to-Keep calculator now:`,
    demoUrl,
    ``,
    `Share your priority referral link with fellow freelancers:`,
    referralUrl,
    ``,
    `Reply directly to this email (${SITE_CONFIG.contactEmail}) anytime with what hurts most in your workflow. We read every note personally.`,
    ``,
    `Shailesh Patel`,
    `Founder, Finaca360`,
    ``,
    `No spam. Unsubscribe anytime: ${SITE_CONFIG.contactEmail}`,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F5F8FF;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#061333;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F5F8FF;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:580px;background-color:#FFFFFF;border-radius:20px;border:1px solid #DCE5F8;overflow:hidden;box-shadow:0 14px 36px rgba(6,19,51,0.08);">
          <!-- Top Brand Banner -->
          <tr>
            <td style="background-color:#061333;padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="left" valign="middle">
                    <span style="display:inline-block;background-color:#0629B6;color:#FFFFFF;font-size:16px;font-weight:800;line-height:1;padding:8px 11px;border-radius:10px;letter-spacing:-0.02em;">f&bull;</span>
                    <span style="display:inline-block;width:1px;height:18px;background-color:rgba(255,255,255,0.3);margin:0 10px;vertical-align:middle;"></span>
                    <span style="font-size:21px;font-weight:800;letter-spacing:-0.025em;color:#FFFFFF;vertical-align:middle;">Finaca360</span>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;background-color:rgba(122,162,255,0.16);border:1px solid rgba(122,162,255,0.35);color:#A8E6CF;font-size:12px;font-weight:700;padding:5px 12px;border-radius:999px;">
                      Spot ${safePosition}
                    </span>
                  </td>
                </tr>
              </table>

              <h1 style="margin:24px 0 8px;font-size:26px;line-height:1.22;font-weight:800;letter-spacing:-0.02em;color:#FFFFFF;">
                You're on the early-access list.
              </h1>
              <p style="margin:0;font-size:15px;line-height:1.55;color:#CBD7EE;">
                Your spot for <strong style="color:#FFFFFF;">3 months of Finaca360 Pro free ($87 value)</strong> is reserved for <span style="color:#FFFFFF;">${safeEmail}</span>.
              </p>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#33415C;">
                Thanks for joining <strong style="color:#061333;">Finaca360</strong>. We are opening early access in waves on web, iOS, and Android, built strictly read-only for freelancers, consultants, and small agencies.
              </p>

              <!-- What Ships in V1 Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F5F8FF;border:1px solid #E0E8FA;border-radius:14px;margin-bottom:22px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <p style="margin:0 0 10px;font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#0629B6;">
                      What Finaca360 handles for you
                    </p>
                    <p style="margin:0 0 8px;font-size:14px;line-height:1.5;color:#061333;">&#10003;&nbsp; <strong>Polite late-invoice chasers</strong> (Day 3, 14 &amp; 30 follow-ups)</p>
                    <p style="margin:0 0 8px;font-size:14px;line-height:1.5;color:#061333;">&#10003;&nbsp; <strong>Daily Safe-to-Keep balance</strong> after tax &amp; bill reserves</p>
                    <p style="margin:0 0 8px;font-size:14px;line-height:1.5;color:#061333;">&#10003;&nbsp; <strong>1-tap Work vs. Personal split</strong> across existing accounts</p>
                    <p style="margin:0;font-size:14px;line-height:1.5;color:#061333;">&#10003;&nbsp; <strong>Hidden card &amp; FX fee alerts</strong> + 1-click CPA export</p>
                  </td>
                </tr>
              </table>

              <!-- Primary CTA -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:24px;">
                <tr>
                  <td align="center" style="border-radius:999px;background-color:#0629B6;">
                    <a href="${safeDemoUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:13px 26px;font-size:14px;font-weight:700;color:#FFFFFF;text-decoration:none;">
                      Try the Live Safe-to-Keep Calculator &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Referral Box -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#FFFFFF;border:1px dashed #B9C8EE;border-radius:14px;margin-bottom:24px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <p style="margin:0 0 6px;font-size:13px;font-weight:700;color:#061333;">
                      Move up in early-access waves
                    </p>
                    <p style="margin:0 0 10px;font-size:13px;line-height:1.5;color:#475569;">
                      Share your personal referral link with fellow freelancers or studio owners:
                    </p>
                    <p style="margin:0;font-size:12px;word-break:break-all;background-color:#F5F8FF;padding:9px 12px;border-radius:8px;color:#0629B6;font-weight:600;">
                      <a href="${safeReferralUrl}" target="_blank" rel="noopener noreferrer" style="color:#0629B6;text-decoration:none;">${safeReferralUrl}</a>
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Founder Sign-off -->
              <p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#33415C;">
                Want a feature prioritized first? Just hit reply to <a href="mailto:${safeContact}" style="color:#0629B6;font-weight:600;">${safeContact}</a>. We read every response personally.
              </p>
              <p style="margin:14px 0 0;font-size:14px;font-weight:700;color:#061333;">
                Shailesh Patel
              </p>
              <p style="margin:2px 0 0;font-size:12px;color:#64748B;">
                Founder &amp; Product Builder, Finaca360
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F8FAFF;border-top:1px solid #E6ECFA;padding:18px 32px;text-align:center;">
              <p style="margin:0;font-size:12px;line-height:1.5;color:#64748B;">
                Read-only by design &middot; Zero ads &middot; <a href="${safeUnsubMailto}" style="color:#0629B6;text-decoration:underline;">Unsubscribe anytime</a>
              </p>
              <p style="margin:6px 0 0;font-size:11px;color:#94A3B8;">
                &copy; 2026 Finaca360. Sent because ${safeEmail} requested early access.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html, text };
}
