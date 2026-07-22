/**
 * Recruit-code gate — security contract for the closed referral partner program.
 *
 * These tests are the gate that prevents an unconfigured / leaky deploy from
 * accidentally accepting any-string-goes for /partners/apply signups.
 */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const ORIG_SCOTT = process.env.RECRUIT_CODE_SCOTT;
const ORIG_ALMA = process.env.RECRUIT_CODE_ALMA;

async function freshHelper() {
  // The helper closes over ENV which closes over process.env at import time,
  // so we need a fresh module instance per env permutation.
  vi.resetModules();
  const mod = await import("./_core/recruitCodes");
  return mod;
}

describe("validateRecruitCode", () => {
  beforeEach(() => {
    process.env.RECRUIT_CODE_SCOTT = "scott-test-code-aaaaaaaaaaaaaaaa";
    process.env.RECRUIT_CODE_ALMA = "alma-test-code-bbbbbbbbbbbbbbbbbb";
  });

  afterEach(() => {
    if (ORIG_SCOTT === undefined) delete process.env.RECRUIT_CODE_SCOTT;
    else process.env.RECRUIT_CODE_SCOTT = ORIG_SCOTT;
    if (ORIG_ALMA === undefined) delete process.env.RECRUIT_CODE_ALMA;
    else process.env.RECRUIT_CODE_ALMA = ORIG_ALMA;
  });

  it("accepts the owner's exact code", async () => {
    const { validateRecruitCode } = await freshHelper();
    expect(validateRecruitCode("scott-test-code-aaaaaaaaaaaaaaaa")).toEqual({
      valid: true,
      recruiter: "owner",
    });
  });

  it("accepts Alma's exact code", async () => {
    const { validateRecruitCode } = await freshHelper();
    expect(validateRecruitCode("alma-test-code-bbbbbbbbbbbbbbbbbb")).toEqual({
      valid: true,
      recruiter: "alma",
    });
  });

  it("rejects an unknown code", async () => {
    const { validateRecruitCode } = await freshHelper();
    expect(validateRecruitCode("definitely-not-a-real-code-abc123")).toEqual({
      valid: false,
      recruiter: null,
    });
  });

  it("rejects an empty / whitespace / nullish code", async () => {
    const { validateRecruitCode } = await freshHelper();
    expect(validateRecruitCode("")).toEqual({ valid: false, recruiter: null });
    expect(validateRecruitCode("   ")).toEqual({ valid: false, recruiter: null });
    expect(validateRecruitCode(null)).toEqual({ valid: false, recruiter: null });
    expect(validateRecruitCode(undefined)).toEqual({ valid: false, recruiter: null });
  });

  it("rejects codes shorter than 8 characters even if env is unset", async () => {
    delete process.env.RECRUIT_CODE_SCOTT;
    delete process.env.RECRUIT_CODE_ALMA;
    const { validateRecruitCode } = await freshHelper();
    expect(validateRecruitCode("abc")).toEqual({ valid: false, recruiter: null });
  });

  it("rejects ALL codes when env vars are blank (no open-by-default)", async () => {
    process.env.RECRUIT_CODE_SCOTT = "";
    process.env.RECRUIT_CODE_ALMA = "";
    const { validateRecruitCode } = await freshHelper();
    expect(validateRecruitCode("scott-test-code-aaaaaaaaaaaaaaaa")).toEqual({
      valid: false,
      recruiter: null,
    });
    expect(validateRecruitCode("alma-test-code-bbbbbbbbbbbbbbbbbb")).toEqual({
      valid: false,
      recruiter: null,
    });
  });

  it("rejects a near-miss (one character off)", async () => {
    const { validateRecruitCode } = await freshHelper();
    expect(validateRecruitCode("scott-test-code-aaaaaaaaaaaaaaab")).toEqual({
      valid: false,
      recruiter: null,
    });
  });
});

describe("isRecruitCodeSystemConfigured", () => {
  beforeEach(() => {
    delete process.env.RECRUIT_CODE_SCOTT;
    delete process.env.RECRUIT_CODE_ALMA;
  });

  afterEach(() => {
    if (ORIG_SCOTT === undefined) delete process.env.RECRUIT_CODE_SCOTT;
    else process.env.RECRUIT_CODE_SCOTT = ORIG_SCOTT;
    if (ORIG_ALMA === undefined) delete process.env.RECRUIT_CODE_ALMA;
    else process.env.RECRUIT_CODE_ALMA = ORIG_ALMA;
  });

  it("returns true when both codes are set to >=8 chars", async () => {
    process.env.RECRUIT_CODE_SCOTT = "scott-test-code-aaaaaaaaaaaaaaaa";
    process.env.RECRUIT_CODE_ALMA = "alma-test-code-bbbbbbbbbbbbbbbbbb";
    const { isRecruitCodeSystemConfigured } = await freshHelper();
    expect(isRecruitCodeSystemConfigured()).toBe(true);
  });

  it("returns false when either code is missing", async () => {
    process.env.RECRUIT_CODE_SCOTT = "scott-test-code-aaaaaaaaaaaaaaaa";
    delete process.env.RECRUIT_CODE_ALMA;
    const { isRecruitCodeSystemConfigured } = await freshHelper();
    expect(isRecruitCodeSystemConfigured()).toBe(false);
  });

  it("returns false when both codes are blank", async () => {
    process.env.RECRUIT_CODE_SCOTT = "";
    process.env.RECRUIT_CODE_ALMA = "";
    const { isRecruitCodeSystemConfigured } = await freshHelper();
    expect(isRecruitCodeSystemConfigured()).toBe(false);
  });
});

describe("Production env health (uses real RECRUIT_CODE_* values)", () => {
  it("real RECRUIT_CODE_SCOTT and RECRUIT_CODE_ALMA are set in this environment", () => {
    const scott = (process.env.RECRUIT_CODE_SCOTT ?? "").trim();
    const alma = (process.env.RECRUIT_CODE_ALMA ?? "").trim();
    expect(scott.length, "RECRUIT_CODE_SCOTT must be configured").toBeGreaterThanOrEqual(16);
    expect(alma.length, "RECRUIT_CODE_ALMA must be configured").toBeGreaterThanOrEqual(16);
    expect(scott).not.toEqual(alma);
  });
});
