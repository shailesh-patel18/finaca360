"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function HowItWorksLine({ stepNumbers }: { stepNumbers: readonly string[] }) {
  const lineRef = React.useRef<HTMLDivElement | null>(null);
  const [lineDrawn, setLineDrawn] = React.useState(false);

  React.useEffect(() => {
    const node = lineRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setLineDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLineDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={lineRef}
      className="relative mt-10 hidden items-center justify-between lg:grid lg:grid-cols-3 lg:gap-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[17%] right-[17%] top-1/2 h-4 -translate-y-1/2 overflow-hidden"
      >
        <div className="mt-[6px] w-full border-t-[3px] border-dotted border-cobalt/45" />
        <div
          className={cn(
            "absolute inset-0 origin-right bg-ice transition-transform duration-700 ease-out motion-reduce:scale-x-0 motion-reduce:transition-none",
            lineDrawn ? "scale-x-0" : "scale-x-100"
          )}
        />
      </div>

      {stepNumbers.map((stepNumber) => (
        <div key={stepNumber} className="relative z-10 flex justify-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-cobalt/15 bg-white font-serif text-4xl font-normal leading-none text-cobalt shadow-soft">
            {stepNumber}
          </span>
        </div>
      ))}
    </div>
  );
}
