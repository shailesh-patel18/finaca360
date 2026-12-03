import { COPY } from "@/content/copy";
import { Chip, Container, Eyebrow, Heading, Reveal, Section } from "@/components/ui";

export function FeaturesSection() {
  const { cards } = COPY.features;

  return (
    <Section id="features" tone="ice" className="scroll-mt-20 border-t border-navy/5">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="light">{COPY.features.eyebrow}</Eyebrow>
          <Heading as="h2" tone="light" className="mt-3 tracking-[-0.025em]">
            {COPY.features.heading}
          </Heading>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-navy-muted">
            {COPY.features.subheading}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {/* Card 1: Auto-capture (5 cols, Deep Midnight Cobalt) */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-card border border-cobalt-bright/25 bg-navy p-7 text-white shadow-[0_18px_42px_-16px_rgba(6,19,51,0.34),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_48px_-16px_rgba(6,19,51,0.44)] motion-reduce:hover:translate-y-0">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Heading as="h3" size="h3" tone="dark">
                    {cards.autoCapture.title}
                  </Heading>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-mint uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint-dark" />
                    Auto
                  </span>
                </div>
                <p className="mt-2 text-base text-slate-300">
                  {cards.autoCapture.description}
                </p>
              </div>

              {/* Alert + Email -> Parsed USD Transaction */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between gap-2.5 sm:gap-3">
                  <div className="flex shrink-0 items-center gap-1.5">
                    <div className="rounded-[10px] bg-white px-2.5 py-1.5 text-xs font-extrabold text-navy shadow-sm">
                      {cards.autoCapture.smsLabel}
                    </div>
                    <div className="flex h-8 w-9 items-center justify-center rounded-[10px] bg-white/95 text-navy shadow-sm">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                    </div>
                  </div>

                  {/* Sky Cobalt Arrow */}
                  <svg
                    width="24"
                    height="16"
                    viewBox="0 0 32 18"
                    fill="none"
                    stroke="#7AA2FF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <line x1="2" y1="9" x2="28" y2="9" />
                    <path d="m22 3 6 6-6 6" />
                  </svg>

                  {/* Real Parsed USD Transaction Pill */}
                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-[14px] bg-ice px-3 py-2 text-navy shadow-sm">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cobalt text-xs font-extrabold text-white">
                        {cards.autoCapture.currencySymbol}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold leading-tight text-navy">
                          {cards.autoCapture.sampleMerchant}
                        </p>
                        <p className="truncate text-[10px] font-medium text-navy-muted">
                          {cards.autoCapture.sampleCategory}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-extrabold text-navy tabular-nums">
                      {cards.autoCapture.sampleAmount}
                    </span>
                  </div>
                </div>

                {/* Timeline track */}
                <div className="relative flex items-center justify-between pt-1">
                  <div className="h-[1.5px] w-full bg-gradient-to-r from-cobalt-bright via-cobalt to-mint-dark" />
                  <span
                    aria-hidden="true"
                    className="absolute left-7 h-2.5 w-2.5 rounded-full bg-cobalt-bright"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-14 h-2.5 w-2.5 rounded-full bg-mint-dark"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Safe-to-keep number (3 cols, Signature Cobalt Blue) */}
          <div className="lg:col-span-3">
            <div className="flex h-full flex-col justify-between rounded-card border border-cobalt-bright/30 bg-cobalt p-7 text-white shadow-card-dark transition-all duration-200 hover:-translate-y-1 hover:shadow-cobalt-glow motion-reduce:hover:translate-y-0">
              <div>
                <Heading as="h3" size="h3" tone="dark">
                  {cards.voiceEntry.title}
                </Heading>
                <p className="mt-2 text-base text-slate-200">{cards.voiceEntry.description}</p>
              </div>

              <div className="mt-6 space-y-3">
                {/* Shielded Safe-to-Keep Reserve Icon */}
                <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-cobalt shadow-sm">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                </div>

                {/* Live Reserve & Safe-to-Keep Pill */}
                <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs shadow-xs">
                  <span className="font-medium text-navy">
                    {cards.voiceEntry.sampleTranscript}
                  </span>
                  <span className="shrink-0 font-bold text-cobalt tabular-nums">
                    {cards.voiceEntry.sampleTag}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Smart categories (4 cols, Light) */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-card border border-navy/10 bg-white p-7 text-navy shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(6,19,51,0.10)] motion-reduce:hover:translate-y-0">
              <div>
                <Heading as="h3" size="h3" tone="light">
                  {cards.smartCategories.title}
                </Heading>
                <p className="mt-2 text-base text-navy-muted">
                  {cards.smartCategories.description}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Chip variant="mint">{cards.smartCategories.chips[0]}</Chip>
                  <Chip variant="cobalt">{cards.smartCategories.chips[1]}</Chip>
                  <Chip variant="coral">{cards.smartCategories.chips[2]}</Chip>
                  <Chip variant="peach">{cards.smartCategories.chips[3]}</Chip>
                </div>

                {/* Subtle stacked allocation bar */}
                <div
                  aria-hidden="true"
                  className="flex h-2 w-full overflow-hidden rounded-full bg-ice"
                >
                  <span className="h-full w-[34%] bg-mint-dark" />
                  <span className="h-full w-[28%] bg-cobalt" />
                  <span className="h-full w-[24%] bg-coral-dark" />
                  <span className="h-full w-[14%] bg-amberOrb-light" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Budgets that warn gently (4 cols, Light) */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-card border border-navy/10 bg-white p-7 text-navy shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(6,19,51,0.10)] motion-reduce:hover:translate-y-0">
              <div>
                <Heading as="h3" size="h3" tone="light">
                  {cards.budgets.title}
                </Heading>
                <p className="mt-2 text-base text-navy-muted">
                  {cards.budgets.description}
                </p>
              </div>

              <div className="mt-6 rounded-[14px] border border-navy/10 bg-ice p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-navy">
                    {cards.budgets.previewLabel}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-navy tabular-nums">
                      {cards.budgets.previewSummary}
                    </span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#F6C667"
                      stroke="#7D5808"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                      <line x1="12" y1="9" x2="12" y2="13" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                  </div>
                </div>
                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-ice-dark">
                  <div className="h-full w-[73%] rounded-full bg-gradient-to-r from-mint-dark via-amberOrb-light to-amberOrb-dark" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 5: Plain-language insights (4 cols, Light) */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-card border border-navy/10 bg-white p-7 text-navy shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(6,19,51,0.10)] motion-reduce:hover:translate-y-0">
              <div>
                <Heading as="h3" size="h3" tone="light">
                  {cards.insights.title}
                </Heading>
                <p className="mt-2 text-base text-navy-muted">
                  {cards.insights.description}
                </p>
              </div>

              <div className="relative mt-6 flex items-center gap-3 rounded-[16px] border border-navy/10 bg-ice px-4 py-3 shadow-xs">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-cobalt shadow-xs">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </span>
                <p className="text-xs font-medium leading-snug text-navy">
                  {cards.insights.exampleBubble}
                </p>
                <span
                  aria-hidden="true"
                  className="ml-auto inline-flex shrink-0 items-center rounded-full bg-mint-light px-2 py-0.5 text-[10px] font-bold text-navy tabular-nums"
                >
                  +$1,400
                </span>
              </div>
            </div>
          </div>

          {/* Card 6: Export and backup (4 cols, Light) */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-card border border-navy/10 bg-white p-7 text-navy shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(6,19,51,0.10)] motion-reduce:hover:translate-y-0">
              <div>
                <Heading as="h3" size="h3" tone="light">
                  {cards.exportBackup.title}
                </Heading>
                <p className="mt-2 text-base text-navy-muted">
                  {cards.exportBackup.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 rounded-[14px] border border-navy/10 bg-ice px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  {(["CSV", "XLSX", "PDF"] as const).map((fmt) => (
                    <span
                      key={fmt}
                      className="rounded-md border border-cobalt/15 bg-white px-2 py-1 text-[10px] font-bold tracking-wider text-cobalt shadow-2xs"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
                <svg
                  width="54"
                  height="36"
                  viewBox="0 0 112 68"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M32 52h48a14 14 0 0 0 2.5-27.8A18 18 0 0 0 48 18a14 14 0 0 0-16 34z"
                    stroke="#0629B6"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                    fill="#FFFFFF"
                  />
                  <rect x="44" y="28" width="24" height="32" rx="4" fill="#0629B6" />
                  <path d="M62 28l6 6h-6v-6z" fill="#7AA2FF" />
                  <path
                    d="M56 38v12m0 0-4-4m4 4 4-4"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Complete V1 Feature Checklist */}
        <Reveal delay={0.14} className="mt-8">
          <div className="rounded-card border border-navy/10 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-4">
              <p className="text-sm font-bold text-navy sm:text-base">
                {COPY.features.checklistTitle}
              </p>
              <span className="rounded-pill bg-cobalt-soft px-3 py-1 text-xs font-semibold text-cobalt">
                Android App · Zero bank logins
              </span>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {COPY.features.checklistItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-navy-muted sm:text-sm">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-mint-light text-navy"
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
