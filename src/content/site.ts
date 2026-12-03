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

const CONTACT_EMAIL = "finaca702@gmail.com";

export const SITE_CONFIG: SiteConfig = {
  name: "Finaca360",
  title: "Finaca360: 1-Link Client Quotes, Paid File Unlock & Alerts",
  tagline: "Send 1 link. Get approved, paid, and protected.",
  description:
    "Android app for freelancers: send 30-second deal links over WhatsApp, get live open alerts, and unlock final files only when paid. Request early access.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://finaca.app",
  locale: "en-US",
  contactEmail: CONTACT_EMAIL,
  contactMailto: `mailto:${CONTACT_EMAIL}`,
  navLinks: [
    { label: "Live demo", href: "/#demo" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Features", href: "/#features" },
    { label: "About", href: "/#about" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
  ],
  headerCta: "Join early access",
  footer: {
    columns: [
      {
        heading: "Product",
        links: [
          { label: "Live Demo", href: "/#demo" },
          { label: "Sample Client Link", href: "/c/demo" },
          { label: "Features", href: "/#features" },
          { label: "Pricing", href: "/#pricing" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About", href: "/about" },
          { label: "Who We Are", href: "/#about" },
          { label: "FAQ", href: "/#faq" },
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
        label: "Finaca360 on YouTube",
        href: "https://www.youtube.com/@Finaca-b9i",
      },
      {
        id: "facebook",
        label: "Finaca360 on Facebook",
        href: "https://www.facebook.com/profile.php?id=61597214665933",
      },
      {
        id: "instagram",
        label: "Finaca360 on Instagram",
        href: "https://www.instagram.com/finaca.official/",
      },
    ],
    copyright: "© 2026 Finaca360. All rights reserved.",
  },
};
