import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface WaitlistRecord {
  id: string;
  email: string;
  referral_code: string;
  referred_by: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  landing_path: string | null;
  referrer: string | null;
  device: string | null;
  locale: string | null;
  primary_pain?: string | null;
  created_at: string;
  unsubscribed: boolean;
}

export type NewWaitlistRecord = Omit<WaitlistRecord, "id" | "created_at" | "unsubscribed">;

export interface WaitlistStore {
  findByEmail(email: string): Promise<WaitlistRecord | null>;
  referralCodeExists(code: string): Promise<boolean>;
  insert(input: NewWaitlistRecord): Promise<{ record: WaitlistRecord; position: number }>;
  updatePrimaryPain(referralCode: string, primaryPain: string): Promise<boolean>;
  getPosition(record: WaitlistRecord): Promise<number>;
  getCount(): Promise<number>;
  listAll(): Promise<WaitlistRecord[]>;
}

class SupabaseSchemaMissingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseSchemaMissingError";
  }
}

const LOCAL_FILE_PATH = path.join(process.cwd(), ".data", "waitlist.json");
let localWriteLock: Promise<void> = Promise.resolve();
let hasLoggedFallbackWarn = false;

async function withLocalLock<T>(task: () => Promise<T>): Promise<T> {
  const previous = localWriteLock;
  let release!: () => void;
  localWriteLock = new Promise<void>((resolve) => {
    release = resolve;
  });
  await previous;
  try {
    return await task();
  } finally {
    release();
  }
}

async function readLocalRecords(): Promise<WaitlistRecord[]> {
  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as WaitlistRecord[]) : [];
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

async function writeLocalRecords(records: WaitlistRecord[]): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_FILE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_FILE_PATH, JSON.stringify(records, null, 2), "utf8");
}

class LocalJsonWaitlistStore implements WaitlistStore {
  async findByEmail(email: string): Promise<WaitlistRecord | null> {
    const records = await readLocalRecords();
    return records.find((r) => r.email === email) ?? null;
  }

  async referralCodeExists(code: string): Promise<boolean> {
    const records = await readLocalRecords();
    return records.some((r) => r.referral_code === code);
  }

  async insert(input: NewWaitlistRecord): Promise<{ record: WaitlistRecord; position: number }> {
    return withLocalLock(async () => {
      const records = await readLocalRecords();
      const existing = records.find((r) => r.email === input.email);
      if (existing) {
        const position = records.findIndex((r) => r.id === existing.id) + 1;
        return { record: existing, position };
      }

      const record: WaitlistRecord = {
        ...input,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        unsubscribed: false,
      };
      records.push(record);
      await writeLocalRecords(records);
      return { record, position: records.length };
    });
  }

  async getPosition(record: WaitlistRecord): Promise<number> {
    const records = await readLocalRecords();
    const index = records.findIndex((r) => r.id === record.id);
    return index >= 0 ? index + 1 : records.length;
  }

  async updatePrimaryPain(referralCode: string, primaryPain: string): Promise<boolean> {
    return withLocalLock(async () => {
      const records = await readLocalRecords();
      const idx = records.findIndex((r) => r.referral_code === referralCode);
      if (idx < 0) return false;
      records[idx] = { ...records[idx]!, primary_pain: primaryPain };
      await writeLocalRecords(records);
      return true;
    });
  }

  async getCount(): Promise<number> {
    const records = await readLocalRecords();
    return records.length;
  }

  async listAll(): Promise<WaitlistRecord[]> {
    return readLocalRecords();
  }
}

class NoopWebSocket {}

class SupabaseWaitlistStore implements WaitlistStore {
  private readonly client: SupabaseClient;

  constructor(url: string, serviceRoleKey: string) {
    this.client = createClient(url, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      // Node 20 lacks a native global WebSocket; disable Realtime transport for server REST-only calls.
      realtime: {
        transport: NoopWebSocket as unknown as NonNullable<
          Parameters<typeof createClient>[2]
        >["realtime"] extends { transport?: infer T }
          ? T
          : never,
      },
    });
  }

  private assertNoSchemaError(error: { code?: string; message?: string } | null, context: string) {
    if (!error) return;
    if (error.code === "PGRST205" || error.message?.includes("public.waitlist")) {
      throw new SupabaseSchemaMissingError(
        "Supabase table public.waitlist not found. Run supabase/schema.sql in Supabase Dashboard -> SQL Editor."
      );
    }
    throw new Error(`Supabase ${context}: ${error.message ?? "unknown error"}`);
  }

  async findByEmail(email: string): Promise<WaitlistRecord | null> {
    const { data, error } = await this.client
      .from("waitlist")
      .select("*")
      .eq("email", email)
      .maybeSingle();

    this.assertNoSchemaError(error, "query error");
    return (data as WaitlistRecord | null) ?? null;
  }

  async referralCodeExists(code: string): Promise<boolean> {
    const { data, error } = await this.client
      .from("waitlist")
      .select("id")
      .eq("referral_code", code)
      .maybeSingle();

    this.assertNoSchemaError(error, "referral check error");
    return Boolean(data);
  }

  async insert(input: NewWaitlistRecord): Promise<{ record: WaitlistRecord; position: number }> {
    const { data, error } = await this.client
      .from("waitlist")
      .insert(input)
      .select("*")
      .single();

    if (error) {
      if (error.code === "23505") {
        const existing = await this.findByEmail(input.email);
        if (existing) {
          const position = await this.getPosition(existing);
          return { record: existing, position };
        }
      }
      this.assertNoSchemaError(error, "insert error");
    }

    const record = data as WaitlistRecord;
    const position = await this.getPosition(record);
    return { record, position };
  }

  async updatePrimaryPain(referralCode: string, primaryPain: string): Promise<boolean> {
    const { error } = await this.client
      .from("waitlist")
      .update({ primary_pain: primaryPain })
      .eq("referral_code", referralCode);

    if (error) {
      if (error.code === "42703" || error.code === "PGRST204") {
        return false;
      }
      this.assertNoSchemaError(error, "update error");
    }
    return true;
  }

  async getPosition(record: WaitlistRecord): Promise<number> {
    const { count, error } = await this.client
      .from("waitlist")
      .select("id", { count: "exact", head: true })
      .lte("created_at", record.created_at);

    if (error) {
      return 1;
    }
    return Math.max(1, count ?? 1);
  }

  async getCount(): Promise<number> {
    const { count, error } = await this.client
      .from("waitlist")
      .select("id", { count: "exact", head: true });

    this.assertNoSchemaError(error, "count error");
    return Math.max(0, count ?? 0);
  }

  async listAll(): Promise<WaitlistRecord[]> {
    const { data, error } = await this.client
      .from("waitlist")
      .select("*")
      .order("created_at", { ascending: false });

    this.assertNoSchemaError(error, "list error");
    return (data as WaitlistRecord[]) ?? [];
  }
}

/**
 * Wraps Supabase with LocalJson fallback so missing schema (PGRST205) or transient outages
 * never cause HTTP 500 errors or dropped waitlist signups.
 */
class ResilientWaitlistStore implements WaitlistStore {
  constructor(
    private readonly primary: WaitlistStore,
    private readonly fallback: WaitlistStore
  ) {}

  private async runWithFallback<T>(fn: (store: WaitlistStore) => Promise<T>): Promise<T> {
    try {
      return await fn(this.primary);
    } catch (error) {
      const reason = error instanceof Error ? error.message : "unknown";
      if (!hasLoggedFallbackWarn) {
        hasLoggedFallbackWarn = true;
        console.warn(
          `[Finaca360 Waitlist] Using local JSON fallback (.data/waitlist.json): ${reason}`
        );
      }
      return fn(this.fallback);
    }
  }

  findByEmail(email: string) {
    return this.runWithFallback((s) => s.findByEmail(email));
  }

  referralCodeExists(code: string) {
    return this.runWithFallback((s) => s.referralCodeExists(code));
  }

  insert(input: NewWaitlistRecord) {
    return this.runWithFallback((s) => s.insert(input));
  }

  updatePrimaryPain(referralCode: string, primaryPain: string) {
    return this.runWithFallback((s) => s.updatePrimaryPain(referralCode, primaryPain));
  }

  getPosition(record: WaitlistRecord) {
    return this.runWithFallback((s) => s.getPosition(record));
  }

  getCount() {
    return this.runWithFallback((s) => s.getCount());
  }

  listAll() {
    return this.runWithFallback((s) => s.listAll());
  }
}

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateReferralCode(length = 8): string {
  const bytes = crypto.randomBytes(length);
  let result = "";
  for (let i = 0; i < length; i++) {
    const byte = bytes[i] ?? 0;
    result += CODE_ALPHABET[byte % CODE_ALPHABET.length];
  }
  return result;
}

export function getWaitlistStore(): WaitlistStore {
  const url =
    process.env.SUPABASE_URL?.trim() || process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  const localStore = new LocalJsonWaitlistStore();
  if (url && key) {
    return new ResilientWaitlistStore(new SupabaseWaitlistStore(url, key), localStore);
  }
  return localStore;
}
