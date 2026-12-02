import type { Metadata } from "next";
import {
  Badge,
  Button,
  Card,
  Chip,
  Container,
  Eyebrow,
  Heading,
  Input,
  Logo,
  Section,
  StatusOrb,
} from "@/components/ui";
import { DESIGN_TOKENS } from "@/styles/tokens";

export const metadata: Metadata = {
  title: "Design System",
  description: "Internal Finaca visual token and primitive verification page.",
  alternates: {
    canonical: "/design-system",
  },
  robots: {
    index: false,
    follow: false,
  },
};

const PALETTE_SWATCHES = [
  { name: "Cobalt", hex: DESIGN_TOKENS.colors.cobalt, textLight: true, role: "Primary brand & CTAs" },
  { name: "Cobalt Bright", hex: DESIGN_TOKENS.colors.cobaltBright, textLight: false, role: "Accents on dark" },
  { name: "Navy", hex: DESIGN_TOKENS.colors.navy, textLight: true, role: "Text & dark sections" },
  {
    name: "Navy Lighter",
    hex: DESIGN_TOKENS.colors.navyLighter,
    textLight: true,
    role: "Dark theme cards",
  },
  { name: "Ice", hex: DESIGN_TOKENS.colors.ice, textLight: false, role: "Light sections" },
  { name: "White", hex: DESIGN_TOKENS.colors.white, textLight: false, role: "Light cards" },
] as const;

const ORB_ITEMS = [
  {
    status: "mint" as const,
    title: "ON TRACK",
    range: "#A8E6CF to #7FD1AE",
    caption: "Calm glow",
  },
  {
    status: "amber" as const,
    title: "NEAR LIMIT",
    range: "#F6C667 to #F2A93B",
    caption: "Soft glow",
  },
  {
    status: "coral" as const,
    title: "OVER BUDGET",
    range: "#F5A097 to #EE7F73",
    caption: "Gentle glow (never harsh red)",
  },
] as const;

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen">
      {/* Brand Mark & Color Palette Header */}
      <Section tone="navy" padding="compact" className="border-b border-cobalt-bright/25 py-10 md:py-12">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className="space-y-3">
              <Eyebrow tone="dark">Brand Mark &amp; Color Palette</Eyebrow>
              <Logo size="lg" tone="dark" />
              <p className="text-base text-slate-200">
                Get paid faster. Know what&apos;s safe to keep.
              </p>
            </div>
            <div>
              <Eyebrow tone="dark" className="mb-3">
                Core Tokens
              </Eyebrow>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {PALETTE_SWATCHES.map((swatch) => (
                  <div key={swatch.name} className="space-y-1.5">
                    <div
                      className="h-14 w-full rounded-[12px] border border-white/20 shadow-soft"
                      style={{ backgroundColor: swatch.hex }}
                      aria-label={`${swatch.name} ${swatch.hex}`}
                    />
                    <p className="text-xs font-semibold text-white">{swatch.name}</p>
                    <p className="font-mono text-[11px] text-slate-300">{swatch.hex}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Typography & Status Orbs */}
      <Section tone="ice">
        <Container className="space-y-16">
          <div className="space-y-6">
            <Eyebrow tone="light">Typography</Eyebrow>
            <div className="grid gap-8 lg:grid-cols-2">
              <Card variant="light" className="space-y-4">
                <Eyebrow tone="light">Inter (UI &amp; Headings)</Eyebrow>
                <Heading as="h1">H1 Display 800</Heading>
                <Heading as="h2">H2 Section Heading 700</Heading>
                <Heading as="h3">H3 Card Heading 700</Heading>
                <p className="text-base text-navy-muted">
                  Body text (Inter 400/500) — calm, supportive, simple, and high contrast on ice
                  and white surfaces.
                </p>
              </Card>

              <Card variant="light" className="space-y-5">
                <Eyebrow tone="light">Playfair Display (Numerals &amp; Mobile Menu Only)</Eyebrow>
                <div className="flex items-baseline gap-8">
                  <span className="font-serif text-6xl font-normal text-cobalt">1</span>
                  <span className="font-serif text-6xl font-normal text-cobalt">2</span>
                  <span className="font-serif text-6xl font-normal text-cobalt">3</span>
                </div>
                <div className="rounded-card bg-navy p-6 text-white">
                  <p className="font-serif text-2xl">How it works</p>
                  <p className="font-serif text-2xl text-cobalt-bright">Features</p>
                </div>
              </Card>
            </div>
          </div>

          {/* Status Orbs */}
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <Eyebrow tone="light">Status Orb &amp; Tone</Eyebrow>
                <Heading as="h2" className="mt-1">
                  Soft glowing mood indicators
                </Heading>
              </div>
              <p className="text-sm text-navy-muted">
                120px large &amp; 64px medium tokens. Calm, supportive, never harsh red.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {ORB_ITEMS.map((orb) => (
                <Card key={orb.status} variant="light" className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-navy-muted">
                    {orb.title}
                  </p>
                  <div className="flex items-center gap-6">
                    <StatusOrb status={orb.status} size="lg" />
                    <StatusOrb status={orb.status} size="md" />
                  </div>
                  <div className="space-y-0.5 text-sm">
                    <p className="font-medium text-navy">{orb.caption}</p>
                    <p className="font-mono text-xs text-navy-muted">{orb.range}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Buttons, Badges, Chips, Inputs */}
          <div className="space-y-6">
            <Eyebrow tone="light">Interactive Primitives</Eyebrow>
            <div className="grid gap-6 lg:grid-cols-2">
              <Card variant="light" className="space-y-5">
                <Heading as="h3">Buttons &amp; Badges</Heading>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" size="md">
                    Primary Cobalt
                  </Button>
                  <Button variant="secondary-outline" size="md">
                    Secondary Outline
                  </Button>
                  <Button variant="dark-navy" size="md">
                    Dark Navy
                  </Button>
                  <Button variant="ghost" size="md">
                    Ghost
                  </Button>
                  <Button variant="primary" size="sm" loading>
                    Loading
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Badge variant="ice-cobalt">Coming soon to iOS and Android</Badge>
                  <Badge variant="cobalt-solid">MOST POPULAR</Badge>
                  <Badge variant="navy-cobalt">PRIVACY FIRST</Badge>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <Chip variant="mint">Food</Chip>
                  <Chip variant="cobalt">Groceries</Chip>
                  <Chip variant="coral">Bills</Chip>
                  <Chip variant="amber">Transport</Chip>
                  <Chip variant="neutral">Shopping</Chip>
                </div>
              </Card>

              <Card variant="light" className="space-y-5">
                <Heading as="h3">Inputs (14px radius)</Heading>
                <Input
                  label="Waitlist email"
                  type="email"
                  placeholder="Enter your email"
                />
                <Input
                  label="Email with validation error"
                  type="email"
                  defaultValue="invalid-email"
                  error="Please enter a valid email address."
                />
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Light vs Dark Card Comparison */}
      <Section tone="navy">
        <Container className="space-y-8">
          <div className="space-y-2">
            <Eyebrow tone="dark">Cards &amp; Components (20px Radius)</Eyebrow>
            <Heading as="h2" tone="dark">
              Light &amp; Dark Theme Surfaces
            </Heading>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card variant="light" className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
                Light Card
              </p>
              <p className="text-3xl font-extrabold text-navy">$78</p>
              <div className="flex items-center justify-between rounded-card border border-navy/10 bg-ice p-4">
                <div>
                  <p className="font-semibold text-navy">Groceries</p>
                  <p className="text-sm text-navy-muted">-$42</p>
                </div>
                <div className="flex items-center gap-3">
                  <Chip variant="neutral">Food</Chip>
                  <StatusOrb status="mint" size="sm" animate={false} />
                </div>
              </div>
            </Card>

            <Card variant="dark" className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-cobalt-bright">
                Dark Card (#0C2052 + Cobalt Border)
              </p>
              <p className="text-3xl font-extrabold text-white">$4,800</p>
              <div className="flex items-center justify-between rounded-card border border-cobalt-bright/25 bg-navy/70 p-4">
                <div>
                  <p className="font-semibold text-white">Groceries</p>
                  <p className="text-sm text-slate-300">-$42</p>
                </div>
                <div className="flex items-center gap-3">
                  <Chip variant="dark">Food</Chip>
                  <StatusOrb status="amber" size="sm" animate={false} />
                </div>
              </div>
              <Input
                tone="dark"
                label="Dark surface input"
                placeholder="Enter your email"
              />
            </Card>

            <Card variant="cobalt" className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                Cobalt Bento Card
              </p>
              <Heading as="h3" tone="dark">
                Safe-to-keep number
              </Heading>
              <p className="text-base text-slate-200">
                Know what&apos;s yours after taxes and bills.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <Button variant="dark-navy" size="sm">
                  Join the waitlist
                </Button>
                <Logo iconOnly tone="dark" size="sm" />
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </div>
  );
}
