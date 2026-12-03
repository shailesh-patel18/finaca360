import Link from "next/link";
import { SITE_CONFIG, type SocialLink } from "@/content/site";
import { Container, Logo } from "@/components/ui";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "youtube":
      return (
        <svg
          width="22"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
        </svg>
      );
    case "facebook":
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.77-1.63 1.57v1.89h2.77l-.44 2.91h-2.33V22c4.78-.76 8.43-4.92 8.43-9.94z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer className="bg-navy text-white" data-tone="navy">
      {/* Top thin cobalt gradient divider */}
      <Container>
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-cobalt-bright/65 to-transparent"
        />
      </Container>

      <Container className="py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Tagline */}
          <div className="space-y-4 lg:col-span-5">
            <Link
              href="/"
              aria-label="Finaca360 home"
              className="inline-block rounded-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-bright focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <Logo size="lg" tone="dark" />
            </Link>
            <p className="max-w-xs text-base text-slate-300">{SITE_CONFIG.tagline}</p>
          </div>

          {/* 3 Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {SITE_CONFIG.footer.columns.map((column) => (
              <div key={column.heading} className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-cobalt-bright">
                  {column.heading}
                </h2>
                <ul className="space-y-3">
                  {column.links.map((link) => {
                    const isDirectAnchor =
                      link.href.startsWith("mailto:") || link.href === "#";
                    const linkClass =
                      "text-sm text-slate-200 transition-colors hover:text-cobalt-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-bright focus-visible:ring-offset-4 focus-visible:ring-offset-navy";

                    return (
                      <li key={link.label}>
                        {isDirectAnchor ? (
                          <a href={link.href} className={linkClass}>
                            {link.label}
                          </a>
                        ) : (
                          <Link href={link.href} prefetch={false} className={linkClass}>
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Social Row */}
        <div className="mt-10 flex items-center justify-start gap-5 lg:justify-end">
          {SITE_CONFIG.footer.socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="inline-flex h-10 w-10 items-center justify-center rounded-pill text-cobalt-bright transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-bright focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <SocialIcon id={social.id} />
            </a>
          ))}
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="mt-8 border-t border-white/15 pt-6">
          <p className="text-sm text-slate-300">{SITE_CONFIG.footer.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
