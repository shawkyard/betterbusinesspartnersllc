/**
 * Recruit-code validation for the closed referral partner program.
 *
 * Only Alma and the platform owner can recruit new partners. They each have a
 * long random code stored in env (`RECRUIT_CODE_SCOTT` for the owner — the env
 * key is preserved for stability; `RECRUIT_CODE_ALMA` for Alma) which they
 * append to their personal recruiting URL — `/partners/apply?rc=<code>`.
 *
 * The server validates with constant-time comparison so a brute-forcer can't
 * time the difference. Codes can be rotated any time from Settings → Secrets;
 * rotating immediately invalidates every previous URL.
 *
 * NOTE for the Resellable Platform Rule: when we tenant-ize, "owner" and "alma"
 * become rows in a per-tenant `recruiters` table and codes become per-recruiter
 * records with `expires_at` + `used_at` for audit. The call sites of
 * `validateRecruitCode` will not change.
 */
import { timingSafeEqual } from "node:crypto";
import { ENV } from "./env";

export type RecruiterId = "owner" | "alma";

interface ValidatedRecruitCode {
  readonly valid: true;
  readonly recruiter: RecruiterId;
}

interface InvalidRecruitCode {
  readonly valid: false;
  readonly recruiter: null;
}

export type RecruitCodeValidation = ValidatedRecruitCode | InvalidRecruitCode;

/** Constant-time string equality. Returns false for any length mismatch. */
function constantTimeEquals(a: string, b: string): boolean {
  if (a.length === 0 || b.length === 0) return false;
  if (a.length !== b.length) return false;
  return timingSafeEqual(Buffer.from(a, "utf8"), Buffer.from(b, "utf8"));
}

/**
 * Returns which recruiter (if any) owns this code.
 * Returns `{ valid: false }` for missing / unknown codes, never throws.
 *
 * Defense: empty/whitespace input is rejected even if env vars are
 * accidentally blank, so an unconfigured deploy can't open the gate.
 */
export function validateRecruitCode(rawCode: string | null | undefined): RecruitCodeValidation {
  const code = (rawCode ?? "").trim();
  if (code.length < 8) return { valid: false, recruiter: null };

  const ownerCode = (ENV.recruitCodeScott ?? "").trim();
  const almaCode = (ENV.recruitCodeAlma ?? "").trim();

  if (ownerCode.length >= 8 && constantTimeEquals(code, ownerCode)) {
    return { valid: true, recruiter: "owner" };
  }
  if (almaCode.length >= 8 && constantTimeEquals(code, almaCode)) {
    return { valid: true, recruiter: "alma" };
  }
  return { valid: false, recruiter: null };
}

/**
 * Returns whether the recruit-code system is even configured. Used by
 * vitest health checks to make sure both env values are present in the
 * deployed environment.
 */
export function isRecruitCodeSystemConfigured(): boolean {
  const ownerCode = (ENV.recruitCodeScott ?? "").trim();
  const almaCode = (ENV.recruitCodeAlma ?? "").trim();
  return ownerCode.length >= 8 && almaCode.length >= 8;
}
