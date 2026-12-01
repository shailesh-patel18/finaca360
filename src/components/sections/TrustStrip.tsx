import { COPY } from "@/content/copy";
import { Container } from "@/components/ui";

type TrustItemId = (typeof COPY.trustStrip)[number]["id"];

function TrustIcon({ id }: { id: TrustItemId }) {
  switch (id) {
    case "private":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0 text-cobalt"
        >
          <path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "biometric":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0 text-cobalt"
        >
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          <circle cx="12" cy="16" r="1" fill="currentColor" />
        </svg>
      );
    case "no-ads":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0 text-cobalt"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m5.7 5.7 12.6 12.6" />
        </svg>
      );
    case "currency":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0 text-cobalt"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8" />
          <path d="M3.6 15h16.8" />
          <path d="M12 3a14.5 14.5 0 0 1 0 18" />
          <path d="M12 3a14.5 14.5 0 0 0 0 18" />
        </svg>
      );
  }
}

export function TrustStrip() {
  return (
    <div
      aria-label="Key privacy and product guarantees"
      className="w-full border-y border-navy/10 bg-white py-5 md:py-6"
    >
      <Container>
        <ul className="grid grid-cols-2 gap-y-4 md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-navy/10">
          {COPY.trustStrip.map((item, idx) => (
            <li
              key={item.id}
              className="flex items-center justify-center gap-3 px-3 text-left md:px-5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cobalt/15 bg-ice shadow-2xs">
                <TrustIcon id={item.id} />
              </span>
              <span className="flex flex-col">
                <span className="text-[10px] font-semibold tracking-wider text-cobalt tabular-nums">
                  0{idx + 1}
                </span>
                <span className="text-xs font-semibold text-navy sm:text-sm">
                  {item.label}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
