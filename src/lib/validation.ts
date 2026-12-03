import { z } from "zod";

export const waitlistSignupSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Please enter your email address.")
    .max(254, "Email address is too long.")
    .email("Please enter a valid email address."),
  company: z.string().max(200).optional(),
  loadedAt: z.number().int().positive().optional(),
  source: z.string().trim().max(64).optional(),
  referredBy: z.string().trim().max(32).optional(),
  utmSource: z.string().trim().max(120).optional(),
  utmMedium: z.string().trim().max(120).optional(),
  utmCampaign: z.string().trim().max(120).optional(),
  landingPath: z.string().trim().max(240).optional(),
  referrer: z.string().trim().max(500).optional(),
  device: z.string().trim().max(32).optional(),
  locale: z.string().trim().max(32).optional(),
});

export const waitlistPainPatchSchema = z.object({
  referralCode: z.string().trim().min(4).max(32),
  primaryPain: z.enum([
    "late-invoices",
    "safe-to-keep",
    "work-personal",
    "fees-taxes",
    "unpaid-files",
    "ghosted-quotes",
    "crm-bloat",
    "whatsapp-chaos",
    "proposal-to-close",
    "client-updates",
    "repeat-retainers",
  ]),
});

export type WaitlistSignupInput = z.infer<typeof waitlistSignupSchema>;
export type WaitlistPainPatchInput = z.infer<typeof waitlistPainPatchSchema>;
