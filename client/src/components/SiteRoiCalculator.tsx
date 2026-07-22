/**
 * SiteRoiCalculator — Customer-facing ROI calculator on the home page.
 *
 * AUDIENCE: the business owner deciding whether to commit to $395/mo · $0 setup
 * on a Better Business Partners audience-targeted website (12-month initial agreement).
 *
 * Different from PartnerEarningsCalculator (which is for partners earning
 * commissions). This one shows: payback period, 12-month net ROI,
 * conversion-lift dollars, churn-savings dollars, and the time saved
 * vs. building the audience pages in-house.
 *
 * Math lives in /shared/customerSiteRoiModel.ts.
 */
import { useMemo, useState, useCallback } from "react";
import { ArrowRight, Clock, TrendingUp, ShieldCheck, Sparkles, Crown } from "lucide-react";
import SiteRoiExecutiveWizard from "./wizard/SiteRoiExecutiveWizard";
import {
  projectSiteRoi,
  SITE_ROI_DEFAULTS,
  type SiteRoiInput,
} from "@shared/customerSiteRoiModel";
import {
  WEBSITE_SETUP_DOLLARS,
  WEBSITE_MONTHLY_DOLLARS,
} from "@shared/pricing";
import type { RoiExportPayload } from "@shared/roiExport";
import RoiExportPanel from "@/components/RoiExportPanel";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const ORANGE_DARK = "#ea580c";

const fmtUSD0 = (n: number) =>
  Number.isFinite(n)
    ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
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
    <div style={{ marginBottom: 16 }}>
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
        style={{ width: "100%", accentColor: ORANGE }}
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
  icon?: React.ReactNode;
  label: string;
  value: string;
  emphasis?: boolean;
  hint?: string;
}

function Stat({ icon, label, value, emphasis, hint }: StatProps) {
  return (
    <div
      style={{
        background: emphasis
          ? `linear-gradient(135deg, rgba(249,115,22,0.16), rgba(234,88,12,0.10))`
          : "rgba(255,255,255,0.04)",
        border: emphasis ? "1px solid rgba(249,115,22,0.45)" : "1px solid rgba(255,255,255,0.10)",
        borderRadius: 14,
        padding: "16px 18px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontFamily: FONT,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: emphasis ? "#fed7aa" : "rgba(255,255,255,0.55)",
          marginBottom: 6,
        }}
      >
        {icon}
        {label}
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: emphasis ? 30 : 24,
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

export default function SiteRoiCalculator() {
  const [advanced, setAdvanced] = useState(false);
  const [executive, setExecutive] = useState(false);
  const [input, setInput] = useState<SiteRoiInput>(SITE_ROI_DEFAULTS);

  const out = useMemo(() => projectSiteRoi(input), [input]);

  const buildPayload = useCallback((): RoiExportPayload => {
    const horizonLabel =
      input.horizonMonths >= 12
        ? `${Math.round(input.horizonMonths / 12)} year${input.horizonMonths >= 24 ? "s" : ""}`
        : `${input.horizonMonths} months`;
    return {
      kind: "site",
      title: "Site ROI Projection",
      subtitle: `Better Business Partners LLC — ${fmtUSD0(WEBSITE_SETUP_DOLLARS)} to start, ${fmtUSD0(WEBSITE_MONTHLY_DOLLARS)}/mo after launch`,
      generatedAt: new Date().toISOString(),
      inputs: {
        title: "Your inputs",
        lines: [
          { label: "Average sale value", value: fmtUSD0(input.avgSaleValue) },
          { label: "Leads per month", value: input.leadsPerMonth.toLocaleString() },
          { label: "Today's close rate", value: `${(input.baselineCloseRate * 100).toFixed(1)}%` },
          { label: "Conversion lift from audience pages", value: `${input.conversionLiftMultiplier.toFixed(2)}×` },
          { label: "Time horizon", value: horizonLabel },
          ...(input.activeRecurringCustomers > 0
            ? [
                { label: "Active recurring customers", value: input.activeRecurringCustomers.toLocaleString() },
                { label: "Today's monthly churn", value: `${(input.baselineChurnRate * 100).toFixed(1)}%` },
                { label: "Churn reduction from audience-fit", value: `${Math.round(input.churnReductionPct * 100)}%` },
              ]
            : []),
        ],
      },
      outputs: {
        title: "Your projection",
        lines: [
          {
            label: `Net ROI over ${horizonLabel}`,
            value: fmtUSD0(out.netRoiOverHorizon),
            hint: `${fmtUSD0(out.totalUpliftOverHorizon)} new revenue − ${fmtUSD0(out.totalCost)} BBP cost`,
            emphasis: true,
          },
          {
            label: "Payback period",
            value:
              out.paybackMonths === -1
                ? "—"
                : out.paybackMonths === 1
                ? "1 month"
                : `${out.paybackMonths} months`,
            hint: "When new revenue covers BBP cost",
          },
          {
            label: "Conversion lift per month",
            value: fmtUSD0(out.conversionLiftMonthly),
            hint: `${fmtUSD0(out.upliftedMonthlyRevenue)} uplifted − ${fmtUSD0(out.baselineMonthlyRevenue)} baseline`,
          },
          {
            label: "Churn savings per month",
            value: fmtUSD0(out.churnSavingsMonthly),
            hint:
              input.activeRecurringCustomers > 0
                ? "Right-fit customers stay longer"
                : "No recurring customers set — switch to Advanced to enable",
          },
          {
            label: "ROI multiple",
            value: Number.isFinite(out.roiMultiple) ? `${out.roiMultiple.toFixed(1)}×` : "∞",
            hint: "Total revenue uplift ÷ total BBP cost",
          },
          {
            label: "Hours saved vs in-house build",
            value: `${out.timeSavedHours.toLocaleString()} hrs`,
            hint: "10 audience pages × ~50 hours of in-house work",
          },
        ],
      },
      reminders: [
        `${out.timeSavedHours}+ hours saved vs. building 10 audience-targeted pages yourself.`,
        "Better conversion across every campaign — same ad spend, more closes.",
        "Right-fit customers churn less — retention compounds for years.",
      ],
      cta: { label: "Start my $395/mo site", url: typeof window !== "undefined" ? `${window.location.origin}/start` : "/start" },
    };
  }, [input, out]);

  if (executive) {
    return (
      <section
        data-testid="site-roi-calculator-executive"
        style={{ background: "linear-gradient(180deg, #0a0a14 0%, #0d0d1a 100%)", padding: "56px 24px" }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <SiteRoiExecutiveWizard initialInput={input} onExit={() => setExecutive(false)} />
        </div>
      </section>
    );
  }

  return (
    <section
      data-testid="site-roi-calculator"
      style={{
        background: "linear-gradient(180deg, #0a0a14 0%, #0d0d1a 100%)",
        padding: "56px 24px",
      }}
    >
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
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
              marginBottom: 12,
            }}
          >
            <Sparkles size={13} /> ROI Calculator
          </div>
          <h2
            style={{
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: "clamp(28px, 4.5vw, 48px)",
              color: "white",
              margin: 0,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            See what a $395/mo site will pay you back.
          </h2>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 15.5,
              color: "rgba(255,255,255,0.65)",
              marginTop: 12,
              lineHeight: 1.55,
              maxWidth: 720,
              margin: "12px auto 0",
            }}
          >
            Audience-targeted sales pages typically lift conversion <strong style={{ color: "white" }}>2-4x</strong>{" "}
            and bring right-fit customers who churn ~30% less. Plug in your numbers — see your payback in
            months, not years.
          </p>
        </div>

        {/* Calculator card */}
        <div
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(249,115,22,0.25)",
            borderRadius: 24,
            padding: "28px 26px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
          }}
        >
          {/* Executive Mode CTA */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 14,
            }}
          >
            <button
              type="button"
              data-testid="site-roi-executive-toggle"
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
              <Crown size={14} /> Executive Mode — 5-year boardroom forecast
            </button>
          </div>

          {/* Mode toggle */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 22,
            }}
          >
            <div
              data-testid="site-roi-mode-toggle"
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
                data-testid="site-roi-mode-simple"
                onClick={() => setAdvanced(false)}
                style={{
                  padding: "8px 18px",
                  borderRadius: 100,
                  border: "none",
                  cursor: "pointer",
                  background: !advanced ? `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})` : "transparent",
                  color: !advanced ? "white" : "rgba(255,255,255,0.7)",
                }}
              >
                Simple
              </button>
              <button
                type="button"
                data-testid="site-roi-mode-advanced"
                onClick={() => setAdvanced(true)}
                style={{
                  padding: "8px 18px",
                  borderRadius: 100,
                  border: "none",
                  cursor: "pointer",
                  background: advanced ? `linear-gradient(135deg, ${ORANGE}, ${ORANGE_DARK})` : "transparent",
                  color: advanced ? "white" : "rgba(255,255,255,0.7)",
                }}
              >
                Advanced
              </button>
            </div>
          </div>

          {/* Body */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.15fr)",
              gap: 28,
            }}
            className="site-roi-grid"
          >
            {/* Inputs */}
            <div>
              <Slider
                label="Average sale value"
                value={input.avgSaleValue}
                min={20}
                max={5000}
                step={20}
                format={(n) => fmtUSD0(n)}
                onChange={(n) => setInput({ ...input, avgSaleValue: n })}
                hint="A meal? $50. A loan deal? $5,000+. Use your own number."
              />
              <Slider
                label="Leads (or qualified visitors) per month"
                value={input.leadsPerMonth}
                min={10}
                max={2000}
                step={10}
                format={(n) => n.toLocaleString()}
                onChange={(n) => setInput({ ...input, leadsPerMonth: n })}
                hint="Anyone who lands on your page or calls."
              />
              <Slider
                label="Today's close rate"
                value={Math.round(input.baselineCloseRate * 1000) / 10}
                min={1}
                max={50}
                step={0.5}
                format={(n) => `${n.toFixed(1)}%`}
                onChange={(n) => setInput({ ...input, baselineCloseRate: n / 100 })}
                hint="Most generic websites convert 1–3%. If you're higher, great — even more upside."
              />

              {advanced && (
                <>
                  <Slider
                    label="Conversion lift from audience pages"
                    value={input.conversionLiftMultiplier}
                    min={1.0}
                    max={5.0}
                    step={0.25}
                    format={(n) => `${n.toFixed(2)}×`}
                    onChange={(n) => setInput({ ...input, conversionLiftMultiplier: n })}
                    hint="Industry studies show 2-4x. Default 2x = conservative."
                  />
                  <Slider
                    label="Time horizon"
                    value={input.horizonMonths}
                    min={6}
                    max={36}
                    step={6}
                    format={(n) => (n >= 12 ? `${Math.round(n / 12)}y` : `${n}mo`)}
                    onChange={(n) => setInput({ ...input, horizonMonths: n })}
                  />
                  <Slider
                    label="Active recurring customers (if applicable)"
                    value={input.activeRecurringCustomers}
                    min={0}
                    max={2000}
                    step={10}
                    format={(n) => n.toLocaleString()}
                    onChange={(n) => setInput({ ...input, activeRecurringCustomers: n })}
                    hint="For subscription / service businesses. Set to 0 if one-time sales only."
                  />
                  {input.activeRecurringCustomers > 0 && (
                    <>
                      <Slider
                        label="Today's monthly churn"
                        value={Math.round(input.baselineChurnRate * 1000) / 10}
                        min={0}
                        max={20}
                        step={0.5}
                        format={(n) => `${n.toFixed(1)}%`}
                        onChange={(n) => setInput({ ...input, baselineChurnRate: n / 100 })}
                      />
                      <Slider
                        label="Churn reduction from audience-fit"
                        value={Math.round(input.churnReductionPct * 100)}
                        min={0}
                        max={60}
                        step={5}
                        format={(n) => `${n}%`}
                        onChange={(n) => setInput({ ...input, churnReductionPct: n / 100 })}
                        hint="Right-fit customers stick. Default 30% lower churn."
                      />
                    </>
                  )}
                </>
              )}

              {!advanced && (
                <div
                  style={{
                    marginTop: 14,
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
                  Have recurring customers (subscriptions, repeat service)? Switch to{" "}
                  <strong>Advanced</strong> to add churn-savings to the math.
                </div>
              )}
            </div>

            {/* Outputs */}
            <div>
              {/* Hero — Net ROI over horizon */}
              <div
                data-testid="site-roi-hero"
                style={{
                  background: `radial-gradient(ellipse at top, rgba(249,115,22,0.20), transparent 70%), rgba(255,255,255,0.03)`,
                  border: "1px solid rgba(249,115,22,0.40)",
                  borderRadius: 18,
                  padding: "22px 26px",
                  marginBottom: 14,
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
                  Net ROI over {input.horizonMonths >= 12 ? `${Math.round(input.horizonMonths / 12)} year${input.horizonMonths >= 24 ? "s" : ""}` : `${input.horizonMonths} months`}
                </div>
                <div
                  style={{
                    fontFamily: FONT,
                    fontWeight: 900,
                    fontSize: "clamp(40px, 7vw, 68px)",
                    color: out.netRoiOverHorizon >= 0 ? "white" : "#fda4af",
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {fmtUSD0(out.netRoiOverHorizon)}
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
                  {fmtUSD0(out.totalUpliftOverHorizon)} new revenue − {fmtUSD0(out.totalCost)} BBP cost ({fmtUSD0(WEBSITE_SETUP_DOLLARS)} setup + {fmtUSD0(WEBSITE_MONTHLY_DOLLARS)}/mo)
                </div>
              </div>

              {/* Stat tiles */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 12,
                }}
              >
                <Stat
                  icon={<Clock size={13} />}
                  label="Payback period"
                  value={
                    out.paybackMonths === -1
                      ? "—"
                      : out.paybackMonths === 1
                      ? "1 month"
                      : `${out.paybackMonths} months`
                  }
                  emphasis
                  hint={out.paybackMonths === -1 ? "Increase any input above zero" : "When new revenue covers BBP cost"}
                />
                <Stat
                  icon={<TrendingUp size={13} />}
                  label="Conversion lift / mo"
                  value={fmtUSD0(out.conversionLiftMonthly)}
                  hint={`${fmtUSD0(out.upliftedMonthlyRevenue)} − ${fmtUSD0(out.baselineMonthlyRevenue)}`}
                />
                <Stat
                  icon={<ShieldCheck size={13} />}
                  label="Churn savings / mo"
                  value={fmtUSD0(out.churnSavingsMonthly)}
                  hint={
                    input.activeRecurringCustomers > 0
                      ? "Right-fit customers stay longer"
                      : "Switch to Advanced to enable"
                  }
                />
                <Stat
                  icon={<Sparkles size={13} />}
                  label="ROI multiple"
                  value={
                    Number.isFinite(out.roiMultiple)
                      ? `${out.roiMultiple.toFixed(1)}×`
                      : "∞"
                  }
                  hint="Total revenue uplift ÷ total BBP cost"
                />
              </div>

              {/* Persistent reminder strip */}
              <div
                data-testid="site-roi-reminder-strip"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: 10,
                  marginTop: 14,
                }}
              >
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
                  <Clock size={14} /> {out.timeSavedHours}+ hours saved vs. building 10 audience pages yourself.
                </div>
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
                  <TrendingUp size={14} /> Better conversion across every campaign — same ad spend, more closes.
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 12px",
                    background: "rgba(249,115,22,0.07)",
                    border: "1px solid rgba(249,115,22,0.22)",
                    borderRadius: 10,
                    fontFamily: FONT,
                    fontSize: 12.5,
                    color: "#fed7aa",
                    lineHeight: 1.4,
                  }}
                >
                  <ShieldCheck size={14} /> Right-fit customers churn less — retention compounds for years.
                </div>
              </div>

              {/* Export panel */}
              <RoiExportPanel testId="site-roi-export" buildPayload={buildPayload} />

              {/* CTA */}
              <a
                href="/start"
                data-testid="site-roi-cta"
                style={{ textDecoration: "none", marginTop: 18, display: "block" }}
              >
                <button
                  style={{
                    width: "100%",
                    padding: "15px 22px",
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
                  Start my $395/mo site <ArrowRight size={16} />
                </button>
              </a>
            </div>
          </div>

          <style>{`
            @media (max-width: 720px) {
              .site-roi-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
