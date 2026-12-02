import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Footer, Header } from "@/components/layout";
import { WaitlistProvider } from "@/components/modals/WaitlistProvider";
import { SITE_CONFIG } from "@/content/site";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-var.woff2",
  weight: "400 800",
  display: "swap",
  preload: true,
  variable: "--font-inter",
});

const playfairDisplay = localFont({
  src: "./fonts/playfair-var.woff2",
  weight: "400 700",
  display: "swap",
  preload: false,
  variable: "--font-playfair",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F8FF" },
    { media: "(prefers-color-scheme: dark)", color: "#061333" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  keywords: [
    "Finaca",
    "automated late invoice reminders",
    "freelance cashflow software",
    "separate business and personal expenses",
    "1099 tax reserve calculator",
    "quickbooks alternative for freelancers",
    "small business profit tracker",
    "waitlist",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "x-default": "/",
    },
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();

  return (
    <html
      lang={SITE_CONFIG.locale}
      className={`${inter.variable} ${playfairDisplay.variable}`}
    >
      <body className="min-h-screen bg-ice font-sans text-navy antialiased selection:bg-cobalt/20 selection:text-navy">
        {plausibleDomain && (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
        <WaitlistProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-pill focus:bg-cobalt focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-card focus:outline-none focus:ring-2 focus:ring-cobalt-bright"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <Footer />
        </WaitlistProvider>
      </body>
    </html>
  );
}
