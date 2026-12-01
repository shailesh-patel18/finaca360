export interface NavLink {
  label: string;
  href: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: readonly FooterLink[];
}

export interface SocialLink {
  id: "youtube" | "facebook" | "instagram";
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  contactEmail: string;
  contactMailto: string;
  navLinks: readonly NavLink[];
  headerCta: string;
  footer: {
    columns: readonly FooterColumn[];
    socialLinks: readonly SocialLink[];
    copyright: string;
  };
}

const CONTACT_EMAIL = "hello@finaca.app";

export const SITE_CONFIG: SiteConfig = {
  name: "Finaca",
  title: "Finaca: Know what's safe to spend, every day",
  tagline: "Your money, tracked. Your data, yours.",
  description:
    "Finaca is a private spending tracker for iOS and Android. Know what's safe to spend every day without manual entry. Join the waitlist for early access.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://finaca.app",
  locale: "en-US",
  contactEmail: CONTACT_EMAIL,
  contactMailto: `mailto:${CONTACT_EMAIL}`,
  navLinks: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Features", href: "/#features" },
    { label: "Privacy", href: "/#privacy" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  headerCta: "Join the waitlist",
  footer: {
    columns: [
      {
        heading: "Product",
        links: [
          { label: "Features", href: "/#features" },
          { label: "Pricing", href: "/#pricing" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About", href: "/about" },
          { label: "Contact", href: `mailto:${CONTACT_EMAIL}` },
        ],
      },
      {
        heading: "Legal",
        links: [
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms", href: "/terms" },
        ],
      },
    ],
    socialLinks: [
      {
        id: "youtube",
        label: "Finaca on YouTube",
        href: "https://www.youtube.com/@Finaca-b9i",
      },
      {
        id: "facebook",
        label: "Finaca on Facebook",
        href: "https://www.facebook.com/profile.php?id=61597214665933",
      },
      {
        id: "instagram",
        label: "Finaca on Instagram",
        href: "https://www.instagram.com/finaca.official/",
      },
    ],
    copyright: "© 2026 Finaca. All rights reserved.",
  },
};
