import { COPY, type ProblemCardCopy } from "@/content/copy";
import { Card, Container, Eyebrow, Heading, Reveal, Section } from "@/components/ui";

function ProblemIcon({ id }: { id: ProblemCardCopy["id"] }) {
  switch (id) {
    case "proposal":
      return (
        <svg
          width="72"
          height="58"
          viewBox="0 0 88 68"
          fill="none"
          stroke="#7AA2FF"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mx-auto"
        >
          <rect x="20" y="10" width="38" height="48" rx="5" fill="#0C2052" />
          <path d="M28 22h18M28 31h22M28 40h12" />
          <circle cx="62" cy="44" r="13" fill="#061333" stroke="#F6C667" />
          <path d="M58 44h8M62 40v8" stroke="#F6C667" transform="rotate(45 62 44)" />
        </svg>
      );
    case "kickoff":
      return (
        <svg
          width="72"
          height="58"
          viewBox="0 0 88 68"
          fill="none"
          stroke="#7AA2FF"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mx-auto"
        >
          <rect x="14" y="14" width="34" height="24" rx="4" fill="#0C2052" />
          <rect x="40" y="30" width="34" height="24" rx="4" fill="#061333" />
          <path d="M22 26h18M48 42h18" />
        </svg>
      );
    case "mid":
      return (
        <svg
          width="72"
          height="58"
          viewBox="0 0 88 68"
          fill="none"
          stroke="#7AA2FF"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mx-auto"
        >
          <rect x="14" y="14" width="60" height="38" rx="6" fill="#0C2052" />
          <path d="M24 28h28M24 38h18" />
          <circle cx="64" cy="33" r="6" fill="#061333" stroke="#7AA2FF" />
        </svg>
      );
    case "closing":
      return (
        <svg
          width="72"
          height="58"
          viewBox="0 0 88 68"
          fill="none"
          stroke="#7AA2FF"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mx-auto"
        >
          <path d="M22 36a20 20 0 1 1 38 9" />
          <path d="M56 37l4 8 8-4" />
          <rect x="28" y="26" width="24" height="20" rx="4" fill="#0C2052" />
          <circle cx="40" cy="36" r="2.5" fill="#7AA2FF" stroke="none" />
        </svg>
      );
  }
}

export function ProblemSection() {
  return (
    <Section id="problem" tone="navy" className="relative scroll-mt-20 overflow-hidden">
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

        <Reveal delay={0.08} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COPY.problem.cards.map((card) => (
            <Card
              key={card.id}
              variant="dark"
              padding="lg"
              className="group flex h-full flex-col items-center text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(122,162,255,0.3)]"
            >
              <span className="mb-4 rounded-full border border-cobalt-bright/25 bg-navy/70 px-3 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-cobalt-bright tabular-nums">
                {card.tag}
              </span>
              <div className="mb-5 flex h-16 items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <ProblemIcon id={card.id} />
              </div>
              <Heading as="h3" size="h4" tone="dark" className="text-lg font-bold">
                {card.title}
              </Heading>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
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
