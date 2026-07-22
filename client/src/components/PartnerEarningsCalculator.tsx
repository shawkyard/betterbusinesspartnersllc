/**
 * PartnerEarningsCalculator — Interactive earnings projection for the
 * Partner Program 2.0.
 *
 * Two modes:
 *   - SIMPLE (default):  one slider — referrals/month — shows lifetime
 *     gross earnings projected over a sensible 24-month horizon.
 *   - ADVANCED:          adds churn rate, time horizon, partner's
 *     minutes-per-referral, and monthly marketing/PR spend. Outputs
 *     gross, net, hourly rate, and ROI multiple.
 *
 * Math lives in /shared/partnerEarningsModel.ts so vitest can lock it
 * with pure-function tests and the React component just renders the
 * already-validated numbers.
 */
import { useMemo, useState, useCallback } from "react";
import { ArrowRight, Clock, Repeat, Sparkles, Crown } from "lucide-react";
import PartnerEarningsExecutiveWizard from "./wizard/PartnerEarningsExecutiveWizard";
import {
  projectEarnings,
  SIMPLE_DEFAULTS,
  type EarningsInput,
} from "@shared/partnerEarningsModel";
import type { RoiExportPayload } from "@shared/roiExport";
import RoiExportPanel from "@/components/RoiExportPanel";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const ORANGE_DARK = "#ea580c";

const fmtUSD0 = (n: number) =>
  Number.isFinite(n)
    ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
    : "—";
const fmtUSD2 = (n: number) =>
  Number.isFinite(n)
    ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 })
    : "—";

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
  hint?: string;
}

function Slider({ label, value, min, max, step, format, onChange, hint }: SliderProps) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          fontFamily: FONT,
          fontSize: 13,
          marginBottom: 6,
          color: "rgba(255,255,255,0.78)",
        }}
      >
        <span style={{ fontWeight: 600 }}>{label}</span>
        <span style={{ fontWeight: 800, color: "white", fontSize: 15 }}>{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: "100%",
          accentColor: ORANGE,
        }}
      />
      {hint ? (
        <div style={{ fontFamily: FONT, fontSize: 11.5, color: "rgba(255,255,255,0.45)", marginTop: 4 }}>
          {hint}
        </div>
      ) : null}
    </div>
  );
}

interface StatProps {
  label: string;
  value: string;
  emphasis?: boolean;
  hint?: string;
}

function Stat({ label, value, emphasis, hint }: StatProps) {
  return (
    <div
      style={{
        background: emphasis
          ? `linear-gradient(135deg, rgba(249,115,22,0.14), rgba(234,88,12,0.10))`
          : "rgba(255,255,255,0.04)",
        border: emphasis ? "1px solid rgba(249,115,22,0.45)" : "1px solid rgba(255,255,255,0.10)",
        borderRadius: 14,
        padding: "16px 18px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: emphasis ? "#fed7aa" : "rgba(255,255,255,0.55)",
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: emphasis ? 28 : 22,
          fontWeight: 900,
          color: "white",
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </div>
      {hint ? (
        <div style={{ fontFamily: FONT, fontSize: 11, color: "rgba(255,255,255,0.55)", marginTop: 6, lineHeight: 1.4 }}>
          {hint}
        </div>
      ) : null}
    </div>
  );
}

export default function PartnerEarningsCalculator() {
  const [advanced, setAdvanced] = useState(false);
  const [executive, setExecutive] = useState(false);
  const [input, setInput] = useState<EarningsInput>(SIMPLE_DEFAULTS);

  const out = useMemo(() => projectEarnings(input), [input]);

  const horizonLabel =
    input.horizonMonths >= 12
      ? `${Math.round(input.horizonMonths / 12)} year${input.horizonMonths >= 24 ? "s" : ""}`
      : `${input.horizonMonths} months`;

  const buildPayload = useCallback((): RoiExportPayload => {
    const hrly = Number.isFinite(out.effectiveHourlyRate)
      ? `${fmtUSD2(out.effectiveHourlyRate)}/hr`
      : "∞ (no time invested)";
    const roi = Number.isFinite(out.roiMultiple)
      ? `${out.roiMultiple.toFixed(1)}×`
      : "∞ (no marketing spend)";
    return {
      kind: "partner",
      title: "Partner Earnings Projection",
      subtitle: "Better Business Partners LLC — 30% setup + 10% lifetime monthly. Quarterly Stripe Connect payouts.",
      generatedAt: new Date().toISOString(),
      inputs: {
        title: "Your inputs",
        lines: [
          { label: "Referrals per month", value: input.referralsPerMonth.toString() },
          { label: "Time horizon", value: horizonLabel },
          { label: "Monthly churn rate", value: `${(input.churnRatePerMonth * 100).toFixed(1)}%` },
          { label: "Minutes invested per referral", value: `${input.minutesPerReferral} min` },
          { label: "Marketing / PR spend per month", value: fmtUSD0(input.marketingSpendPerMonth) },
        ],
      },
      outputs: {
        title: "Your projection",
        lines: [
          {
            label: `Net earnings over ${horizonLabel}`,
            value: fmtUSD0(out.netEarnings),
            hint: `${fmtUSD0(out.grossEarnings)} gross − ${fmtUSD0(out.marketingCost)} marketing`,
            emphasis: true,
          },
          {
            label: "Setup commissions",
            value: fmtUSD0(out.setupCommissions),
            hint: `${input.referralsPerMonth * input.horizonMonths} sites × first-month commission`,
          },
          {
            label: "Lifetime monthly commissions",
            value: fmtUSD0(out.subscriptionCommissions),
            hint: "$49.50/mo per active customer, every month they stay",
          },
          {
            label: "Active customers at horizon end",
            value: out.activeCustomersAtHorizonEnd.toString(),
            hint: "After accounting for monthly churn",
          },
          {
            label: "Hours invested",
            value: `${out.hoursInvested.toFixed(1)} hrs`,
            hint: `${input.minutesPerReferral} min × ${input.referralsPerMonth * input.horizonMonths} referrals`,
          },
          {
            label: "Effective hourly rate",
            value: hrly,
            hint: "Net earnings ÷ hours invested",
          },
          {
            label: "ROI multiple",
            value: roi,
            hint: "Net earnings ÷ marketing spend",
          },
        ],
      },
      reminders: [
        "Lifetime monthlies — every month a customer stays, you get paid.",
        "Right-fit customers churn less — your subscription commission lasts longer.",
        "Quarterly Stripe Connect payouts — secure ACH direct to your bank.",
      ],
      cta: {
        label: "Apply to the partner program",
        url: typeof window !== "undefined" ? `${window.location.origin}/partners/apply` : "/partners/apply",
      },
    };
  }, [input, out, horizonLabel]);

  if (executive) {
    return (
      <section data-testid="partner-earnings-calculator-executive" style={{ padding: "32px 24px 56px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <PartnerEarningsExecutiveWizard initialInput={input} onExit={() => setExecutive(false)} />
        </div>
      </section>
    );
  }

  return (
    <section
      data-testid="partner-earnings-calculator"
      style={{ padding: "32px 24px 56px" }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          background: "linear-gradient(180deg, #0d0d1a 0%, #0a0a14 100%)",
          border: "1px solid rgba(249,115,22,0.25)",
          borderRadius: 24,
          padding: "32px 28px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 22,
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(249,115,22,0.12)",
                border: "1px solid rgba(249,115,22,0.35)",
                color: "#fed7aa",
                fontFamily: FONT,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                borderRadius: 100,
                padding: "6px 12px",
                marginBottom: 10,
              }}
            >
              <Sparkles size={13} /> Estimate Your Earnings
            </div>
            <h2
              style={{
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: "clamp(24px, 3.5vw, 36px)",
                color: "white",
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              Move the slider. See the math.
            </h2>
            <p
              style={{
                fontFamily: FONT,
                fontSize: 14.5,
                color: "rgba(255,255,255,0.65)",
                marginTop: 6,
                lineHeight: 1.5,
                maxWidth: 640,
              }}
            >
              Honest projection — every minute you put in compounds for the lifetime of every customer
              you bring. Our customers stick around because audience-targeted pages bring right-fit
              buyers, so your 10% subscription commission keeps paying.
            </p>
          </div>

          {/* Executive Mode CTA + mode toggle */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end" }}>
            <button
              type="button"
              data-testid="partner-earnings-executive-toggle"
              onClick={() => setExecutive(true)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                borderRadius: 100,
                background: "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(234,88,12,0.10))",
                border: "1px solid rgba(249,115,22,0.45)",
                color: "#fed7aa",
                fontFamily: FONT,
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.04em",
              }}
            >
              <Crown size={14} /> Executive Mode — 5-year forecast
            </button>
          <div
            data-testid="calculator-mode-toggle"
            style={{
              display: "inline-flex",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 100,
              padding: 4,
              fontFamily: FONT,
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            <button
              type="button"
              data-testid="calculator-mode-simple"
              onClick={() => setAdvanced(false)}
              style={{
                padding: "8px 16px",
                borderRadius: 100,
                border: "none",
                cursor: "pointer",
                background: !advanced ? `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})` : "transparent",
                color: !advanced ? "white" : "rgba(255,255,255,0.7)",
                transition: "all 0.2s ease",
              }}
            >
              Simple
            </button>
            <button
              type="button"
              data-testid="calculator-mode-advanced"
              onClick={() => setAdvanced(true)}
              style={{
                padding: "8px 16px",
                borderRadius: 100,
                border: "none",
                cursor: "pointer",
                background: advanced ? `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})` : "transparent",
                color: advanced ? "white" : "rgba(255,255,255,0.7)",
                transition: "all 0.2s ease",
              }}
            >
              Advanced
            </button>
          </div>
          </div>
        </div>

        {/* Body grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.1fr)",
            gap: 28,
          }}
          className="calculator-grid"
        >
          {/* Inputs */}
          <div>
            <Slider
              label="New referrals per month"
              value={input.referralsPerMonth}
              min={1}
              max={20}
              step={1}
              format={(n) => `${n}/mo`}
              onChange={(n) => setInput({ ...input, referralsPerMonth: n })}
              hint="Most active partners send 2–4 a month."
            />

            {advanced && (
              <>
                <Slider
                  label="Time horizon"
                  value={input.horizonMonths}
                  min={6}
                  max={60}
                  step={6}
                  format={(n) => (n >= 12 ? `${Math.round(n / 12)}y` : `${n}mo`)}
                  onChange={(n) => setInput({ ...input, horizonMonths: n })}
                  hint="How far out to project. Subscription commissions are lifetime, this just bounds the model."
                />
                <Slider
                  label="Customer churn rate"
                  value={Math.round(input.churnRatePerMonth * 1000) / 10}
                  min={0}
                  max={10}
                  step={0.5}
                  format={(n) => `${n.toFixed(1)}% / mo`}
                  onChange={(n) => setInput({ ...input, churnRatePerMonth: n / 100 })}
                  hint="Default 3%. Audience-targeted pages bring right-fit customers, so real-world churn runs lower."
                />
                <Slider
                  label="Your time per referral"
                  value={input.minutesPerReferral}
                  min={5}
                  max={120}
                  step={5}
                  format={(n) => `${n} min`}
                  onChange={(n) => setInput({ ...input, minutesPerReferral: n })}
                  hint="DM, intro call, follow-up. We close the deal — you don't sell."
                />
                <Slider
                  label="Your monthly marketing/PR spend"
                  value={input.marketingSpendPerMonth}
                  min={0}
                  max={2000}
                  step={50}
                  format={(n) => fmtUSD0(n)}
                  onChange={(n) => setInput({ ...input, marketingSpendPerMonth: n })}
                  hint="LinkedIn ads, sponsored posts, lunches. Most partners spend $0."
                />
              </>
            )}

            {!advanced && (
              <div
                style={{
                  marginTop: 16,
                  padding: 14,
                  background: "rgba(34,197,94,0.07)",
                  border: "1px solid rgba(34,197,94,0.25)",
                  borderRadius: 12,
                  fontFamily: FONT,
                  fontSize: 13,
                  color: "#bbf7d0",
                  lineHeight: 1.55,
                }}
              >
                Want to see what your time + ad spend really earns you? Switch to <strong>Advanced</strong>.
              </div>
            )}
          </div>

          {/* Outputs */}
          <div>
            {/* Hero number */}
            <div
              data-testid="calculator-hero-number"
              style={{
                background: `radial-gradient(ellipse at top, rgba(249,115,22,0.18), transparent 70%), rgba(255,255,255,0.03)`,
                border: "1px solid rgba(249,115,22,0.35)",
                borderRadius: 18,
                padding: "20px 24px",
                marginBottom: 16,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "#fed7aa",
                  marginBottom: 6,
                }}
              >
                Projected gross over {horizonLabel}
              </div>
              <div
                style={{
                  fontFamily: FONT,
                  fontWeight: 900,
                  fontSize: "clamp(40px, 6vw, 64px)",
                  color: "white",
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                }}
              >
                {fmtUSD0(out.grossEarnings)}
              </div>
              <div
                style={{
                  fontFamily: FONT,
                  fontSize: 13,
                  color: "rgba(255,255,255,0.65)",
                  marginTop: 8,
                  lineHeight: 1.5,
                }}
              >
                {fmtUSD0(out.setupCommissions)} in setup commissions + {fmtUSD0(out.subscriptionCommissions)} in lifetime monthlies
              </div>
            </div>

            {/* Stat tiles */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: advanced ? "repeat(2, minmax(0, 1fr))" : "1fr 1fr",
                gap: 12,
              }}
            >
              {advanced ? (
                <>
                  <Stat
                    label="Net (after marketing)"
                    value={fmtUSD0(out.netEarnings)}
                    emphasis
                    hint={out.marketingCost > 0 ? `${fmtUSD0(out.marketingCost)} marketing spent` : "$0 spent — keep it that way"}
                  />
                  <Stat
                    label="Effective hourly rate"
                    value={Number.isFinite(out.effectiveHourlyRate) ? `${fmtUSD0(out.effectiveHourlyRate)}/hr` : "∞"}
                    hint={`${out.hoursInvested.toFixed(0)} hours over ${horizonLabel}`}
                  />
                  <Stat
                    label="Active customers (end of horizon)"
                    value={out.activeCustomersAtHorizonEnd.toString()}
                    hint="Surviving cohort after monthly churn"
                  />
                  <Stat
                    label={out.marketingCost > 0 ? "ROI multiple" : "Lifetime monthlies"}
                    value={
                      out.marketingCost > 0 && Number.isFinite(out.roiMultiple)
                        ? `${out.roiMultiple.toFixed(1)}×`
                        : fmtUSD2(out.subscriptionCommissions)
                    }
                    hint={out.marketingCost > 0 ? "Net earnings ÷ marketing spend" : "$49.50 per active customer per month"}
                  />
                </>
              ) : (
                <>
                  <Stat
                    label="Setup commissions"
                    value={fmtUSD0(out.setupCommissions)}
                    hint={`${input.referralsPerMonth * input.horizonMonths} sites × ${fmtUSD2(148.5)}`}
                  />
                  <Stat
                    label="Lifetime monthlies"
                    value={fmtUSD0(out.subscriptionCommissions)}
                    emphasis
                    hint="$49.50/mo per active customer, every month"
                  />
                </>
              )}
            </div>

            {/* Persistent reminders strip */}
            <div
              data-testid="calculator-reminder-strip"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 10,
                marginTop: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 12px",
                  background: "rgba(34,197,94,0.07)",
                  border: "1px solid rgba(34,197,94,0.22)",
                  borderRadius: 10,
                  fontFamily: FONT,
                  fontSize: 12.5,
                  color: "#bbf7d0",
                  lineHeight: 1.4,
                }}
              >
                <Repeat size={14} /> Lifetime — every month they stay, you get paid.
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 12px",
                  background: "rgba(96,165,250,0.07)",
                  border: "1px solid rgba(96,165,250,0.22)",
                  borderRadius: 10,
                  fontFamily: FONT,
                  fontSize: 12.5,
                  color: "#bfdbfe",
                  lineHeight: 1.4,
                }}
              >
                <Clock size={14} /> Right-fit customers churn less — your monthlies last longer.
              </div>
            </div>

            {/* Export panel */}
            <RoiExportPanel testId="partner-earnings-export" buildPayload={buildPayload} />

            {/* CTA */}
            <a
              href={`tel:+18016248688`}
              data-testid="calculator-cta"
              style={{ textDecoration: "none", marginTop: 18, display: "block" }}
            >
              <button
                style={{
                  width: "100%",
                  padding: "14px 22px",
                  fontFamily: FONT,
                  fontWeight: 800,
                  fontSize: 15,
                  borderRadius: 12,
                  background: `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})`,
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 10px 24px rgba(249,115,22,0.4)",
                  display: "inline-flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                Talk to Better Business Partners <ArrowRight size={16} />
              </button>
            </a>
          </div>
        </div>

        {/* Mobile: stack */}
        <style>{`
          @media (max-width: 720px) {
            .calculator-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
