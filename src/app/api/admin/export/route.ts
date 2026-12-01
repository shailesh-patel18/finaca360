import { NextResponse } from "next/server";
import { isValidAdminKey } from "@/lib/admin-auth";
import { getWaitlistStore } from "@/lib/waitlist-store";

export const runtime = "nodejs";

function escapeCsvCell(value: string | boolean | null | undefined): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const formulaSafe = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  const escaped = formulaSafe.replace(/"/g, '""');
  return `"${escaped}"`;
}

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key");

  if (!isValidAdminKey(key)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const store = getWaitlistStore();
    const records = await store.listAll();

    const headers = [
      "email",
      "referral_code",
      "referred_by",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "landing_path",
      "referrer",
      "device",
      "locale",
      "created_at",
      "unsubscribed",
    ];

    const rows = records.map((row) =>
      [
        row.email,
        row.referral_code,
        row.referred_by,
        row.utm_source,
        row.utm_medium,
        row.utm_campaign,
        row.landing_path,
        row.referrer,
        row.device,
        row.locale,
        row.created_at,
        row.unsubscribed,
      ]
        .map(escapeCsvCell)
        .join(",")
    );

    const csv = [headers.join(","), ...rows].join("\r\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="finaca-waitlist.csv"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Admin export error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
