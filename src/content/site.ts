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
  title: "Finaca360: Late Invoice Reminders & Freelance Cashflow",
  tagline: "Get paid on time. Know what's safe to keep.",
  description:
    "Finaca360 automates late-invoice reminders, 1-tap work vs. personal splits, and true safe-to-keep cashflow for freelancers. Join the waitlist.",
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
          { label: "Features", href: "/#features" },
          { label: "Pricing", href: "/#pricing" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About", href: "/about" },
          { label: "Who We Are", href: "/#about" },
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
