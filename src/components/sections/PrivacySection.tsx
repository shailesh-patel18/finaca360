import Link from "next/link";
import { COPY } from "@/content/copy";
import { PhoneChassis } from "@/components/three/PhoneChassis";
import { Container, Eyebrow, Heading, Reveal, Section, buttonStyles } from "@/components/ui";

export function PrivacySection() {
  return (
    <Section id="privacy" tone="navy" className="scroll-mt-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left White Rounded Panel with Layered 3D Phone & Cobalt Shield */}
          <Reveal className="lg:col-span-6">
            <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-card bg-white p-8 shadow-card sm:min-h-[420px] sm:p-10">
              {/* Soft mint & cobalt decorative circles */}
              <div
                aria-hidden="true"
                className="absolute right-12 top-8 h-24 w-24 rounded-full bg-mint-light/55"
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(6,41,182,0.16) 0%, rgba(168,230,207,0.22) 52%, transparent 74%)",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cobalt/15"
              />

              {/* Dotted pattern bottom-left */}
              <svg
                width="96"
                height="96"
                viewBox="0 0 96 96"
                fill="#0629B6"
                fillOpacity="0.28"
                aria-hidden="true"
                className="absolute bottom-6 left-10"
              >
                {[0, 1, 2, 3, 4, 5].map((row) =>
                  [0, 1, 2, 3, 4, 5].map((col) => (
                    <circle
                      key={`${row}-${col}`}
                      cx={8 + col * 14}
                      cy={8 + row * 14}
                      r="2.2"
                    />
                  ))
                )}
              </svg>

              {/* Wave lines bottom-right */}
              <svg
                width="108"
                height="36"
                viewBox="0 0 108 36"
                fill="none"
                stroke="#0629B6"
                strokeOpacity="0.35"
                strokeWidth="1.6"
                aria-hidden="true"
                className="absolute bottom-14 right-8"
              >
                <path d="M2 10c10-8 20-8 30 0s20 8 30 0 20-8 30 0 10 4 14 0" />
                <path d="M2 20c10-8 20-8 30 0s20 8 30 0 20-8 30 0 10 4 14 0" />
                <path d="M2 30c10-8 20-8 30 0s20 8 30 0 20-8 30 0 10 4 14 0" />
              </svg>

              {/* Floating verification pills (tablet+) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-8 hidden items-center gap-1.5 rounded-full border border-navy/10 bg-white px-3 py-1.5 text-[11px] font-semibold text-navy shadow-soft sm:inline-flex"
              >
                <span className="h-2 w-2 rounded-full bg-mint-dark" />
                <span>Passwords: Never stored</span>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-5 bottom-8 hidden items-center gap-1.5 rounded-full border border-cobalt/15 bg-white px-3 py-1.5 text-[11px] font-semibold text-navy shadow-soft sm:inline-flex"
              >
                <span className="h-2 w-2 rounded-full bg-cobalt" />
                <span>Access: Read-only</span>
              </div>

              {/* Layered CSS 3D Titanium Phone holding Cobalt Blue shield + padlock */}
              <div className="relative z-10 [perspective:950px]">
                <div className="transition-transform duration-300 [transform:rotateY(6deg)_rotateX(2deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)] motion-reduce:[transform:none]">
                  <PhoneChassis
                    theme="light"
                    size="compact"
                    hideSideButtons
                    className="h-[312px] w-[178px] ring-1 ring-cobalt/35"
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center px-3">
                      <svg
                        width="104"
                        height="118"
                        viewBox="0 0 112 128"
                        fill="none"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="shieldCobalt" x1="16" y1="8" x2="96" y2="118" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#3B6BF6" />
                            <stop offset="55%" stopColor="#0629B6" />
                            <stop offset="100%" stopColor="#041A78" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M56 10L98 28V62C98 90 79.5 110.5 56 119C32.5 110.5 14 90 14 62V28L56 10Z"
                          fill="url(#shieldCobalt)"
                          stroke="#7AA2FF"
                          strokeWidth="3"
                        />
                        <path
                          d="M56 18L90 32.5V61.5C90 84.5 74.8 101.6 56 109.2C37.2 101.6 22 84.5 22 61.5V32.5L56 18Z"
                          fill="#FFFFFF"
                          fillOpacity="0.14"
                        />
                        <rect x="40" y="57" width="32" height="26" rx="5" fill="#FFFFFF" />
                        <path
                          d="M46 57V49C46 43.48 50.48 39 56 39C61.52 39 66 43.48 66 49V57"
                          stroke="#FFFFFF"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                        <circle cx="56" cy="68" r="3" fill="#0629B6" />
                        <path d="M56 70V75" stroke="#0629B6" strokeWidth="2.5" strokeLinecap="round" />
                      </svg>
                      <span className="mt-2 rounded-full border border-cobalt/15 bg-white px-2.5 py-0.5 text-[9.5px] font-semibold text-navy shadow-2xs">
                        Read-only connection
                      </span>
                    </div>
                  </PhoneChassis>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Privacy Copy & Bullets */}
          <Reveal delay={0.12} className="space-y-7 lg:col-span-6">
            <div className="space-y-4">
              <Eyebrow tone="dark" variant="pill">
                {COPY.privacy.eyebrow}
              </Eyebrow>
              <Heading as="h2" tone="dark" className="tracking-[-0.025em]">
                {COPY.privacy.heading}
              </Heading>
            </div>

            <ul className="space-y-4">
              {COPY.privacy.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cobalt-electric text-white"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-base font-medium text-slate-100 sm:text-lg">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href={COPY.privacy.ctaHref}
                className={buttonStyles({
                  variant: "secondary-outline",
                  size: "lg",
                  tone: "dark",
                  className: "focus-visible:ring-offset-navy",
                })}
              >
                <span>{COPY.privacy.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
