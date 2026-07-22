/**
 * TrustBadgeRow
 * ----------------------------------------------------------------------------
 * A small, dark-theme row of trust signals that sits directly under a paid
 * call-to-action button. Conversion best-practice: show this *immediately*
 * after the price, not at the bottom of the page.
 *
 * What it surfaces (left-to-right):
 *   1. "Secure Stripe checkout" with a green padlock icon
 *   2. The four major card brand wordmarks (VISA / Mastercard / AMEX / Discover)
 *      rendered as accessible inline SVGs so we don't ship any third-party
 *      image assets, don't break in offline previews, and don't trip the
 *      "no images in /client/public" rule.
 *   3. "256-bit SSL"
 *   4. "PCI-compliant"
 *   5. "12-month agreement" with a green check icon
 *
 * The component is deliberately self-contained (inline styles, brand tokens
 * taken from the rest of the BBP site) so it drops into /start, /pricing,
 * audience-page checkouts, and the partner-apply flow without any layout
 * coupling.
 */
import type { ReactNode, CSSProperties } from "react";
import { ShieldCheck, Lock, BadgeCheck } from "lucide-react";

const FONT = "'Plus Jakarta Sans', sans-serif";
const WHITE_60 = "rgba(255,255,255,0.6)";
const WHITE_12 = "rgba(255,255,255,0.12)";

type Variant = "default" | "compact";

interface TrustBadgeRowProps {
  variant?: Variant;
  /** Optional extra outer style overrides (e.g. marginTop). */
  style?: CSSProperties;
  /** Append a custom test-id for downstream automation. */
  testId?: string;
}

// ---------------------------------------------------------------------------
// Card-brand wordmarks (inline SVG, monochrome white at 60% opacity so they
// read as trust signals without competing with the orange CTA above).
// ---------------------------------------------------------------------------
const CARD_BRANDS: Array<{ name: string; svg: ReactNode }> = [
  {
    name: "Visa",
    svg: (
      <svg
        viewBox="0 0 48 16"
        width="36"
        height="14"
        role="img"
        aria-label="Visa"
        fill="currentColor"
      >
        <text
          x="0"
          y="13"
          fontFamily="Arial Black, Helvetica, sans-serif"
          fontSize="14"
          fontWeight="900"
          letterSpacing="-0.5"
        >
          VISA
        </text>
      </svg>
    ),
  },
  {
    name: "Mastercard",
    svg: (
      <svg
        viewBox="0 0 32 20"
        width="28"
        height="14"
        role="img"
        aria-label="Mastercard"
      >
        <circle cx="12" cy="10" r="7" fill="currentColor" opacity="0.85" />
        <circle cx="20" cy="10" r="7" fill="currentColor" opacity="0.55" />
      </svg>
    ),
  },
  {
    name: "American Express",
    svg: (
      <svg
        viewBox="0 0 48 16"
        width="40"
        height="14"
        role="img"
        aria-label="American Express"
        fill="currentColor"
      >
        <text
          x="0"
          y="12"
          fontFamily="Arial Black, Helvetica, sans-serif"
          fontSize="9"
          fontWeight="900"
          letterSpacing="0.5"
        >
          AMEX
        </text>
      </svg>
    ),
  },
  {
    name: "Discover",
    svg: (
      <svg
        viewBox="0 0 56 16"
        width="48"
        height="14"
        role="img"
        aria-label="Discover"
        fill="currentColor"
      >
        <text
          x="0"
          y="12"
          fontFamily="Arial Black, Helvetica, sans-serif"
          fontSize="9"
          fontWeight="900"
          letterSpacing="0.3"
        >
          DISCOVER
        </text>
      </svg>
    ),
  },
];

// ---------------------------------------------------------------------------
// A single chip in the row: optional icon + small label, glass-style border.
// ---------------------------------------------------------------------------
function Chip({
  icon,
  label,
}: {
  icon?: ReactNode;
  label: ReactNode;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "5px 10px",
        borderRadius: 999,
        border: `1px solid ${WHITE_12}`,
        background: "rgba(255,255,255,0.025)",
        color: WHITE_60,
        fontFamily: FONT,
        fontSize: 11.5,
        fontWeight: 700,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
      }}
    >
      {icon}
      {label}
    </span>
  );
}

export default function TrustBadgeRow({
  variant = "default",
  style,
  testId = "trust-badge-row",
}: TrustBadgeRowProps) {
  const compact = variant === "compact";

  return (
    <div
      data-testid={testId}
      style={{
        marginTop: compact ? 10 : 14,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: compact ? 8 : 10,
        ...style,
      }}
    >
      {/* Row 1 — Secure checkout + agreement chips */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 6,
        }}
      >
        <Chip
          icon={<Lock size={11} color="#22C55E" strokeWidth={2.5} />}
          label="Secure Stripe checkout"
        />
        <Chip
          icon={<ShieldCheck size={11} color="#22C55E" strokeWidth={2.5} />}
          label="256-bit SSL"
        />
        <Chip
          icon={<BadgeCheck size={11} color="#22C55E" strokeWidth={2.5} />}
          label="PCI-compliant"
        />
        <Chip
          icon={<ShieldCheck size={11} color="#F97316" strokeWidth={2.5} />}
          label="12-month initial agreement"
        />
      </div>

      {/* Row 2 — Accepted card brands */}
      <div
        data-testid={`${testId}-cards`}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          color: WHITE_60,
        }}
        aria-label="Accepted cards"
      >
        {CARD_BRANDS.map(b => (
          <span key={b.name} style={{ lineHeight: 0 }}>
            {b.svg}
          </span>
        ))}
      </div>
    </div>
  );
}
