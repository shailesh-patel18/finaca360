import crypto from "crypto";

export function isValidAdminKey(providedKey: string | undefined | null): boolean {
  const expectedKey = process.env.ADMIN_KEY?.trim();
  if (!expectedKey || !providedKey) {
    return false;
  }

  const providedBuf = Buffer.from(providedKey.trim(), "utf8");
  const expectedBuf = Buffer.from(expectedKey, "utf8");

  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}
