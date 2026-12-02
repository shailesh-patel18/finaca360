import { COPY, type ProblemCardCopy } from "@/content/copy";
import { Card, Container, Eyebrow, Heading, Reveal, Section } from "@/components/ui";

function ProblemIcon({ id }: { id: ProblemCardCopy["id"] }) {
  switch (id) {
    case "typing":
      // Overdue invoice & clock icon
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
          <rect x="18" y="8" width="40" height="50" rx="5" fill="#0C2052" />
          <path d="M26 20h20M26 29h24M26 38h14" />
          <circle cx="62" cy="44" r="14" fill="#061333" stroke="#F6C667" />
          <path d="M62 37v7l5 3" stroke="#F6C667" />
        </svg>
      );
    case "charts":
      // Bank balance illusion / tax shock icon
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
          <rect x="14" y="12" width="44" height="30" rx="5" fill="#0C2052" />
          <path d="M22 23h16M22 32h28" />
          <rect x="40" y="28" width="34" height="28" rx="5" fill="#061333" />
          <path d="M57 35v14M52 39.5c0-2 2.2-3 5-3s5 1 5 3-2 2.5-5 3-5 1-5 3 2.2 3 5 3 5-1 5-3" />
        </svg>
      );
    case "clutter":
      // Complex spreadsheet / ledger overload icon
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
          <rect x="14" y="10" width="60" height="46" rx="5" fill="#0C2052" />
          <path d="M14 21h60M34 21v35M54 21v35M14 33h60M14 45h60" />
          <circle cx="64" cy="15.5" r="1.5" fill="#7AA2FF" stroke="none" />
          <circle cx="58" cy="15.5" r="1.5" fill="#7AA2FF" stroke="none" />
        </svg>
      );
  }
}

export function ProblemSection() {
  return (
    <Section id="problem" tone="navy" className="relative scroll-mt-20 overflow-hidden">
      {/* Subtle top spotlight on dark surface */}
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
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            {COPY.problem.subheading}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 grid gap-6 md:grid-cols-3">
          {COPY.problem.cards.map((card) => (
            <Card
              key={card.id}
              variant="dark"
              padding="lg"
              className="group flex h-full flex-col items-center text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(122,162,255,0.3)]"
            >
              <span className="mb-5 rounded-full border border-cobalt-bright/25 bg-navy/70 px-3 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-cobalt-bright tabular-nums">
                {card.tag}
              </span>
              <div className="mb-6 flex h-20 items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <ProblemIcon id={card.id} />
              </div>
              <Heading as="h3" size="h3" tone="dark">
                {card.title}
              </Heading>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {card.description}
              </p>
            </Card>
          ))}
        </Reveal>

        <Reveal delay={0.14} className="mt-12 text-center">
          <div className="inline-flex items-center gap-2.5 rounded-pill border border-cobalt-bright/25 bg-navy-lighter/80 px-5 py-2.5 shadow-soft">
            <span className="text-sm font-semibold text-white sm:text-base">
              {COPY.problem.closingLine}
            </span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7AA2FF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
