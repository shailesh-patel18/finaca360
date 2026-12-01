import { COPY, type ProblemCardCopy } from "@/content/copy";
import { Card, Container, Eyebrow, Heading, Reveal, Section } from "@/components/ui";

function ProblemIcon({ id }: { id: ProblemCardCopy["id"] }) {
  switch (id) {
    case "typing":
      return (
        <svg
          width="88"
          height="68"
          viewBox="0 0 88 68"
          fill="none"
          stroke="#7AA2FF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mx-auto"
        >
          {/* Keyboard frame */}
          <rect x="10" y="10" width="68" height="32" rx="4" />
          <path d="M44 10V4M44 4H54" />
          {/* Keys */}
          <path d="M16 17h4M24 17h4M32 17h4M40 17h4M48 17h4M56 17h4M64 17h8" />
          <path d="M16 24h6M26 24h4M34 24h4M42 24h4M50 24h4M58 24h4M66 24h6" />
          <path d="M16 31h8M28 31h28M60 31h12" />
          {/* Left & right hands */}
          <path d="M20 62v-10c0-3 2-5 4-6l2-7c0.5-1.5 2.5-1.5 3 0v7l2-10c0.5-1.5 2.5-1.5 3 0v11l2-7c0.5-1.5 2.5-1.5 3 0v12c0 4-2 7-5 9v2" />
          <path d="M68 62v-10c0-3-2-5-4-6l-2-7c-0.5-1.5-2.5-1.5-3 0v7l-2-10c-0.5-1.5-2.5-1.5-3 0v11l-2-7c-0.5-1.5-2.5-1.5-3 0v12c0 4 2 7 5 9v2" />
        </svg>
      );
    case "charts":
      return (
        <svg
          width="88"
          height="68"
          viewBox="0 0 88 68"
          fill="none"
          stroke="#7AA2FF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mx-auto"
        >
          {/* Back chart card */}
          <rect x="12" y="10" width="32" height="22" rx="3" />
          <path d="M18 26v-6M24 26v-10M30 26v-4M36 26v-8" />
          {/* Right chart card */}
          <rect x="38" y="24" width="36" height="24" rx="3" fill="#0C2052" />
          <path d="M44 43v-7M50 43v-12M56 43v-9M62 43v-14M68 43v-6" />
          {/* Pie chart circle */}
          <circle cx="28" cy="48" r="12" fill="#0C2052" />
          <path d="M28 48V36M28 48l9.5 7.2" />
          {/* Question mark bubble */}
          <circle cx="66" cy="15" r="10" fill="#0C2052" />
          <path d="M63.5 12.5a2.7 2.7 0 0 1 5.1 1c0 1.7-2.6 2.1-2.6 3.7" />
          <circle cx="66" cy="20.2" r="0.7" fill="#7AA2FF" stroke="none" />
        </svg>
      );
    case "clutter":
      return (
        <svg
          width="88"
          height="68"
          viewBox="0 0 88 68"
          fill="none"
          stroke="#7AA2FF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mx-auto"
        >
          {/* Top-left browser window */}
          <rect x="14" y="8" width="34" height="22" rx="3" />
          <path d="M14 14h34" />
          {/* AD badge */}
          <rect x="54" y="10" width="20" height="14" rx="3" fill="#0C2052" />
          <text
            x="64"
            y="20"
            textAnchor="middle"
            fill="#7AA2FF"
            stroke="none"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            AD
          </text>
          {/* Center SPAM popup */}
          <rect x="28" y="21" width="36" height="22" rx="3" fill="#0C2052" />
          <text
            x="46"
            y="35"
            textAnchor="middle"
            fill="#7AA2FF"
            stroke="none"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            SPAM
          </text>
          {/* Megaphone card */}
          <rect x="14" y="38" width="28" height="20" rx="3" fill="#0C2052" />
          <path d="M21 48l10-4v8l-10-4zM31 44l3-1v10l-3-1" />
          {/* Close X popup */}
          <rect x="48" y="42" width="24" height="16" rx="3" fill="#0C2052" />
          <circle cx="60" cy="50" r="4.5" />
          <path d="M58.3 48.3l3.4 3.4M61.7 48.3l-3.4 3.4" />
        </svg>
      );
  }
}

export function ProblemSection() {
  const tags = ["01 / FRICTION", "02 / NOISE", "03 / CLUTTER"] as const;

  return (
    <Section id="problem" tone="navy" className="relative scroll-mt-20 overflow-hidden">
      {/* Subtle 2026 top spotlight on dark surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[720px] -translate-x-1/2 rounded-full opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, rgba(6,41,182,0.42) 0%, rgba(122,162,255,0.12) 50%, transparent 74%)",
        }}
      />

      <Container className="relative z-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="dark">{COPY.problem.eyebrow}</Eyebrow>
          <Heading as="h2" tone="dark" className="mt-3 tracking-[-0.025em]">
            {COPY.problem.heading}
          </Heading>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 grid gap-6 md:grid-cols-3">
          {COPY.problem.cards.map((card, index) => (
            <Card
              key={card.id}
              variant="dark"
              padding="lg"
              className="group flex h-full flex-col items-center text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(122,162,255,0.3)]"
            >
              <span className="mb-5 rounded-full border border-cobalt-bright/25 bg-navy/70 px-3 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-cobalt-bright tabular-nums">
                {tags[index]}
              </span>
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-navy/55 transition-transform duration-300 group-hover:scale-105">
                <ProblemIcon id={card.id} />
              </div>
              <Heading as="h3" size="h4" tone="dark" className="text-xl font-bold">
                {card.title}
              </Heading>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {card.description}
              </p>
            </Card>
          ))}
        </Reveal>

        <Reveal delay={0.25} className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.05] px-6 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <p className="text-lg font-medium text-white sm:text-xl">
              {COPY.problem.closingLine}
            </p>
            <svg
              width="24"
              height="22"
              viewBox="0 0 44 38"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M27.5 7.5H20.2C16.4 7.5 15.1 11.4 14.3 17.8C13.6 24.5 12 29.8 8 29.8C4.6 29.8 4.4 24.1 8.4 21.2C11.6 18.8 16 18.5 27.5 18.5"
                stroke="#7AA2FF"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="35.5" cy="18.5" r="2.9" fill="#7AA2FF" />
            </svg>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
