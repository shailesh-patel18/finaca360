import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Card, Container, Eyebrow, Heading, Section, buttonStyles } from "@/components/ui";
import { isValidAdminKey } from "@/lib/admin-auth";
import { getWaitlistStore, type WaitlistRecord } from "@/lib/waitlist-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Waitlist Stats",
  robots: {
    index: false,
    follow: false,
  },
};

interface BreakdownItem {
  label: string;
  count: number;
}

function countBy(records: WaitlistRecord[], pick: (r: WaitlistRecord) => string): BreakdownItem[] {
  const map = new Map<string, number>();
  for (const r of records) {
    const key = pick(r);
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
}

function buildDailySeries(records: WaitlistRecord[], days = 14) {
  const now = new Date();
  const buckets = new Map<string, number>();
  const labels: string[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i));
    const key = d.toISOString().slice(0, 10);
    labels.push(key);
    buckets.set(key, 0);
  }

  for (const r of records) {
    const dayKey = r.created_at.slice(0, 10);
    if (buckets.has(dayKey)) {
      buckets.set(dayKey, (buckets.get(dayKey) ?? 0) + 1);
    }
  }

  return labels.map((date) => ({
    date,
    shortLabel: date.slice(5),
    count: buckets.get(date) ?? 0,
  }));
}

export default async function AdminStatsPage({
  searchParams,
}: {
  searchParams: { key?: string };
}) {
  const providedKey = typeof searchParams.key === "string" ? searchParams.key : undefined;
  if (!isValidAdminKey(providedKey) || !providedKey) {
    notFound();
  }

  const store = getWaitlistStore();
  const records = await store.listAll();

  const now = new Date();
  const todayKey = now.toISOString().slice(0, 10);
  const sevenDaysAgoMs = now.getTime() - 7 * 24 * 60 * 60 * 1000;

  const totalSignups = records.length;
  const signupsToday = records.filter((r) => r.created_at.slice(0, 10) === todayKey).length;
  const signupsLast7Days = records.filter(
    (r) => new Date(r.created_at).getTime() >= sevenDaysAgoMs
  ).length;

  const dailySeries = buildDailySeries(records, 14);
  const maxDailyCount = Math.max(1, ...dailySeries.map((d) => d.count));

  const topUtmSources = countBy(records, (r) => r.utm_source || "Direct / None");
  const topReferrers = countBy(
    records.filter((r) => Boolean(r.referred_by)),
    (r) => r.referred_by || "Unknown"
  );
  const topPageReferrers = countBy(records, (r) => r.referrer || "Direct");
  const deviceSplit = countBy(records, (r) => r.device || "unknown");
  const painVotes = countBy(
    records.filter((r) => Boolean(r.primary_pain)),
    (r) => r.primary_pain || "None"
  );

  const storageBackend =
    process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
      ? "Supabase"
      : "Local JSON (.data/waitlist.json)";

  return (
    <Section tone="ice" padding="compact" className="py-12 md:py-16">
      <Container className="space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Eyebrow tone="light">Internal Analytics</Eyebrow>
            <Heading as="h1" size="h2" tone="light" className="mt-1">
              Waitlist Interest Dashboard
            </Heading>
            <p className="mt-1 text-sm text-navy-muted">Storage: {storageBackend}</p>
          </div>

          <a
            href={`/api/admin/export?key=${encodeURIComponent(providedKey)}`}
            download="finaca-waitlist.csv"
            className={buttonStyles({ variant: "primary", size: "md" })}
          >
            Export CSV
          </a>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid gap-6 sm:grid-cols-3">
          <Card variant="light" padding="md">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
              Total signups
            </p>
            <p
              data-testid="admin-total-signups"
              className="mt-2 text-4xl font-extrabold text-navy"
            >
              {totalSignups}
            </p>
          </Card>

          <Card variant="light" padding="md">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
              Signups today
            </p>
            <p
              data-testid="admin-today-signups"
              className="mt-2 text-4xl font-extrabold text-navy"
            >
              {signupsToday}
            </p>
          </Card>

          <Card variant="light" padding="md">
            <p className="text-xs font-semibold uppercase tracking-wider text-navy-muted">
              Last 7 days
            </p>
            <p
              data-testid="admin-7d-signups"
              className="mt-2 text-4xl font-extrabold text-navy"
            >
              {signupsLast7Days}
            </p>
          </Card>
        </div>

        {/* Daily Signups SVG Bar Chart (Last 14 Days) */}
        <Card variant="light" padding="lg" className="space-y-4">
          <div className="flex items-center justify-between">
            <Heading as="h2" size="h3" tone="light">
              Daily signups (last 14 days, UTC)
            </Heading>
            <span className="text-xs font-medium text-navy-muted">
              Peak: {maxDailyCount}
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 700 180"
              width="700"
              height="180"
              role="img"
              aria-label="Daily signups over the last 14 days"
              className="h-auto w-full min-w-[520px]"
            >
              <line x1="20" y1="140" x2="680" y2="140" stroke="#061333" strokeOpacity="0.15" />
              {dailySeries.map((day, idx) => {
                const slotWidth = 660 / dailySeries.length;
                const barWidth = 26;
                const x = 20 + idx * slotWidth + (slotWidth - barWidth) / 2;
                const barHeight = Math.round((day.count / maxDailyCount) * 108);
                const y = 140 - barHeight;

                return (
                  <g key={day.date}>
                    <rect
                      x={x}
                      y={day.count > 0 ? y : 136}
                      width={barWidth}
                      height={day.count > 0 ? Math.max(4, barHeight) : 4}
                      rx="6"
                      fill={day.count > 0 ? "#0629B6" : "#E8EFFC"}
                    />
                    {day.count > 0 && (
                      <text
                        x={x + barWidth / 2}
                        y={y - 6}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill="#061333"
                      >
                        {day.count}
                      </text>
                    )}
                    <text
                      x={x + barWidth / 2}
                      y="162"
                      textAnchor="middle"
                      fontSize="10"
                      fill="#3E4C63"
                    >
                      {day.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </Card>

        {/* Breakdowns Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card variant="light" padding="md" className="space-y-4">
            <Heading as="h2" size="h4" tone="light">
              Top UTM Sources
            </Heading>
            <ul className="space-y-2.5 text-sm">
              {topUtmSources.length === 0 ? (
                <li className="text-navy-muted">No signups recorded yet.</li>
              ) : (
                topUtmSources.map((item) => (
                  <li key={item.label} className="flex items-center justify-between">
                    <span className="truncate pr-4 font-medium text-navy">{item.label}</span>
                    <span className="rounded-pill bg-ice px-3 py-0.5 font-semibold text-navy">
                      {item.count}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </Card>

          <Card variant="light" padding="md" className="space-y-4">
            <Heading as="h2" size="h4" tone="light">
              Device Split
            </Heading>
            <ul className="space-y-2.5 text-sm">
              {deviceSplit.length === 0 ? (
                <li className="text-navy-muted">No signups recorded yet.</li>
              ) : (
                deviceSplit.map((item) => (
                  <li key={item.label} className="flex items-center justify-between">
                    <span className="capitalize font-medium text-navy">{item.label}</span>
                    <span className="rounded-pill bg-ice px-3 py-0.5 font-semibold text-navy">
                      {item.count}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </Card>

          <Card variant="light" padding="md" className="space-y-4">
            <Heading as="h2" size="h4" tone="light">
              Top Referrers (ref code)
            </Heading>
            <ul className="space-y-2.5 text-sm">
              {topReferrers.length === 0 ? (
                <li className="text-navy-muted">No referral codes recorded yet.</li>
              ) : (
                topReferrers.map((item) => (
                  <li key={item.label} className="flex items-center justify-between">
                    <span className="font-mono font-medium text-navy">{item.label}</span>
                    <span className="rounded-pill bg-ice px-3 py-0.5 font-semibold text-navy">
                      {item.count}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </Card>

          <Card variant="light" padding="md" className="space-y-4">
            <Heading as="h2" size="h4" tone="light">
              Top Page Referrers
            </Heading>
            <ul className="space-y-2.5 text-sm">
              {topPageReferrers.length === 0 ? (
                <li className="text-navy-muted">No page referrers recorded yet.</li>
              ) : (
                topPageReferrers.map((item) => (
                  <li key={item.label} className="flex items-center justify-between">
                    <span className="truncate pr-4 font-medium text-navy">{item.label}</span>
                    <span className="rounded-pill bg-ice px-3 py-0.5 font-semibold text-navy">
                      {item.count}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </Card>

          <Card variant="light" padding="md" className="space-y-4 md:col-span-2">
            <Heading as="h2" size="h4" tone="light">
              #1 Prospect Pain Votes (Discovery Poll)
            </Heading>
            <ul className="space-y-2.5 text-sm">
              {painVotes.length === 0 ? (
                <li className="text-navy-muted">No discovery poll votes recorded yet.</li>
              ) : (
                painVotes.map((item) => (
                  <li key={item.label} className="flex items-center justify-between">
                    <span className="font-medium text-navy">{item.label}</span>
                    <span className="rounded-pill bg-cobalt-soft px-3 py-0.5 font-semibold text-cobalt">
                      {item.count}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
