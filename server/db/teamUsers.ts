import { randomBytes, scrypt as _scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { eq } from "drizzle-orm";
import { getDb } from "../db";
import { teamUsers, type TeamUser } from "../../drizzle/schema";

const scrypt = promisify(_scrypt) as (
  password: string | Buffer,
  salt: string | Buffer,
  keylen: number,
  options?: Record<string, number>,
) => Promise<Buffer>;

// scrypt parameters — solid defaults for a small internal team.
const N = 16384;
const r = 8;
const p = 1;
const KEYLEN = 64;

/**
 * Hash a plaintext password into a self-describing string:
 *   scrypt$N$r$p$saltHex$hashHex
 * The salt is random per-password; the format lets us verify without separate
 * columns and lets us bump parameters later without breaking old hashes.
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const derived = await scrypt(password, salt, KEYLEN, { N, r, p });
  return `scrypt$${N}$${r}$${p}$${salt.toString("hex")}$${derived.toString("hex")}`;
}

/** Constant-time verify of a plaintext password against a stored hash string. */
export async function verifyPassword(
  password: string,
  stored: string,
): Promise<boolean> {
  try {
    const parts = stored.split("$");
    if (parts.length !== 6 || parts[0] !== "scrypt") return false;
    const n = Number(parts[1]);
    const rr = Number(parts[2]);
    const pp = Number(parts[3]);
    const salt = Buffer.from(parts[4], "hex");
    const expected = Buffer.from(parts[5], "hex");
    const derived = await scrypt(password, salt, expected.length, {
      N: n,
      r: rr,
      p: pp,
    });
    if (derived.length !== expected.length) return false;
    return timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

/** Normalize a username to the canonical login handle. */
export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

export async function getTeamUserByUsername(
  username: string,
): Promise<TeamUser | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const rows = await db
    .select()
    .from(teamUsers)
    .where(eq(teamUsers.username, normalizeUsername(username)))
    .limit(1);
  return rows[0];
}

export async function touchTeamUserLogin(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db
    .update(teamUsers)
    .set({ lastSignedIn: new Date() })
    .where(eq(teamUsers.id, id));
}

/**
 * Verify a username/password pair. Returns the team user on success, null otherwise.
 * Rejects inactive accounts.
 */
export async function authenticateTeamUser(
  username: string,
  password: string,
): Promise<TeamUser | null> {
  const user = await getTeamUserByUsername(username);
  if (!user || !user.active) return null;
  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) return null;
  return user;
}
