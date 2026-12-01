"use client";

import * as React from "react";
import { COPY } from "@/content/copy";
import { Container, Heading, Reveal, Section } from "@/components/ui";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const { faq } = COPY;
  const [openId, setOpenId] = React.useState<string | null>(faq.items[0]?.id ?? null);

  const faqJsonLd = React.useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    }),
    [faq.items]
  );

  const toggleItem = (id: string, question: string) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      if (next === id) {
        track("faq_open", { question });
      }
      return next;
    });
  };

  return (
    <Section id="faq" tone="ice" className="scroll-mt-20 border-t border-navy/5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Heading as="h2" tone="light">
            {faq.heading}
          </Heading>
        </Reveal>

        <Reveal delay={0.08} className="mx-auto mt-10 max-w-3xl">
          <div className="divide-y divide-navy/10 overflow-hidden rounded-card border border-navy/10 bg-white shadow-card">
            {faq.items.map((item) => {
              const isOpen = openId === item.id;
              const triggerId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

              return (
                <div key={item.id}>
                  <h3 className="m-0">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id, item.question)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-ice/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cobalt sm:px-8 sm:py-6"
                    >
                      <span
                        className={cn(
                          "text-base font-bold sm:text-lg",
                          isOpen ? "text-cobalt" : "text-navy"
                        )}
                      >
                        {item.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cobalt-soft/60 text-cobalt"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#0629B6"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          {!isOpen && <line x1="12" y1="5" x2="12" y2="19" />}
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-6 pt-0 text-base leading-relaxed text-navy-muted sm:px-8">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
