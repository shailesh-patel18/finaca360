import { COPY } from "@/content/copy";
import { Container, Eyebrow, Heading, Reveal, Section } from "@/components/ui";

export function ComparisonSection() {
  return (
    <Section id="comparison" tone="ice" className="scroll-mt-20 border-t border-navy/5">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="light">{COPY.comparison.eyebrow}</Eyebrow>
          <Heading as="h2" tone="light" className="mt-3 tracking-[-0.025em]">
            {COPY.comparison.heading}
          </Heading>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-navy-muted">
            {COPY.comparison.subheading}
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          {/* Desktop / Tablet Matrix */}
          <div className="hidden overflow-hidden rounded-[22px] border border-navy/12 bg-white shadow-[0_18px_46px_-22px_rgba(6,19,51,0.16)] md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-navy/10 bg-ice/70">
                  <th className="px-6 py-4 font-bold text-navy">Workflow bottleneck</th>
                  <th className="px-6 py-4 font-semibold text-navy-muted">
                    WhatsApp + Google Drive
                  </th>
                  <th className="px-6 py-4 font-semibold text-navy-muted">
                    HoneyBook / Bonsai
                  </th>
                  <th className="bg-cobalt px-6 py-4 font-bold text-white">
                    Finaca360 (Android + 1-Link)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10">
                {COPY.comparison.rows.map((row) => (
                  <tr key={row.feature} className="hover:bg-ice/40">
                    <td className="px-6 py-4 font-semibold text-navy">{row.feature}</td>
                    <td className="px-6 py-4 text-navy-muted">{row.spreadsheets}</td>
                    <td className="px-6 py-4 text-navy-muted">{row.accounting}</td>
                    <td className="bg-cobalt-soft/55 px-6 py-4 font-bold text-cobalt">
                      <span className="inline-flex items-center gap-2">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="shrink-0"
                        >
                          <path d="m5 12 5 5L20 7" />
                        </svg>
                        {row.finaca}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List */}
          <div className="space-y-4 md:hidden">
            {COPY.comparison.rows.map((row) => (
              <div
                key={row.feature}
                className="rounded-2xl border border-navy/12 bg-white p-5 shadow-xs"
              >
                <p className="text-sm font-bold text-navy">{row.feature}</p>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-start justify-between gap-3 text-navy-muted">
                    <span className="font-semibold">WhatsApp/Drive:</span>
                    <span className="text-right">{row.spreadsheets}</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 text-navy-muted">
                    <span className="font-semibold">Desktop CRMs:</span>
                    <span className="text-right">{row.accounting}</span>
                  </div>
                  <div className="flex items-start justify-between gap-3 rounded-xl bg-cobalt-soft px-3 py-2 font-bold text-cobalt">
                    <span>Finaca360:</span>
                    <span className="text-right">{row.finaca}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
