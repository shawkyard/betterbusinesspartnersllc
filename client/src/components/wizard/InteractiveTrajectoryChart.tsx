/**
 * InteractiveTrajectoryChart — boardroom-grade interactive preview used in
 * Step 4 of every Executive Mode wizard, before the user generates the PDF.
 *
 * Differs from the static TrajectoryChart by adding:
 *   - View-mode toggle: Cumulative / Yearly / Both
 *   - Metric toggle:    Net Profit / Gross Revenue / ROI %
 *   - Click-to-pin year selector that surfaces a detail panel
 *     (members, revenue, costs, net, ROI, cumulative) with growth deltas
 *   - Always-visible "Click any year for detail" affordance
 *
 * Pure presentation; no data fetching. Receives an array of ForecastYear and
 * a memberLabel from the calling wizard (e.g. "Customers", "Pipeline Value
 * Recovered", "Annual Referrals").
 */
import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import {
  fmtExecUSD,
  fmtPct,
  type ForecastYear,
} from "@shared/executiveRoiForecast";

type ViewMode = "cumulative" | "yearly" | "both";
type Metric = "net" | "revenue" | "roi";

const FONT = "'Plus Jakarta Sans', sans-serif";
const ORANGE = "#F97316";
const ORANGE_LIGHT = "#FB923C";
const GREEN = "rgba(16,185,129,0.65)";
const BLUE = "#60A5FA";

interface Props {
  years: ForecastYear[];
  memberLabel?: string;
  height?: number;
  /** Optional pre-pinned year (1-5). */
  initialPinned?: number;
}

export default function InteractiveTrajectoryChart({
  years,
  memberLabel = "Customers",
  height = 320,
  initialPinned,
}: Props) {
  const [viewMode, setViewMode] = useState<ViewMode>("both");
  const [metric, setMetric] = useState<Metric>("net");
  const [pinnedYear, setPinnedYear] = useState<number | null>(initialPinned ?? null);

  const data = useMemo(
    () =>
      years.map((y) => ({
        yearNum: y.year,
        year: `Year ${y.year}`,
        netProfit: Math.round(y.netProfit),
        revenue: Math.round(y.incrementalRevenue),
        cumulative: Math.round(y.cumulativeNetProfit),
        roiPct: Math.round(y.roiPct * 10) / 10,
        members: y.members,
        activeMembers: y.activeMembers,
        variableCost: Math.round(y.variableCost),
        fixedCost: Math.round(y.fixedCost),
      })),
    [years],
  );

  const pinned = useMemo(
    () => (pinnedYear ? years.find((y) => y.year === pinnedYear) ?? null : null),
    [pinnedYear, years],
  );
  const prevYear = useMemo(
    () =>
      pinned && pinned.year > 1
        ? years.find((y) => y.year === pinned.year - 1) ?? null
        : null,
    [pinned, years],
  );

  const yearlyKey: keyof (typeof data)[number] =
    metric === "revenue" ? "revenue" : metric === "roi" ? "roiPct" : "netProfit";
  const yearlyLabel =
    metric === "revenue"
      ? "Year revenue"
      : metric === "roi"
      ? "Year ROI %"
      : "Year net profit";

  const tickFormatter = (v: number) =>
    metric === "roi" ? `${Math.round(v)}%` : fmtExecUSD(Number(v));

  return (
    <div data-testid="exec-wizard-interactive-chart">
      {/* ── Toolbar ────────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 12,
          marginBottom: 14,
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            fontFamily: FONT,
            fontSize: 11,
            letterSpacing: 1.4,
            fontWeight: 700,
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          5-Year Trajectory · Interactive Preview
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <SegmentedToggle
            value={viewMode}
            onChange={(v) => setViewMode(v as ViewMode)}
            options={[
              { id: "cumulative", label: "Cumulative" },
              { id: "yearly", label: "Yearly" },
              { id: "both", label: "Both" },
            ]}
            testId="exec-chart-view-toggle"
          />
          <SegmentedToggle
            value={metric}
            onChange={(v) => setMetric(v as Metric)}
            options={[
              { id: "net", label: "Net" },
              { id: "revenue", label: "Revenue" },
              { id: "roi", label: "ROI %" },
            ]}
            testId="exec-chart-metric-toggle"
          />
        </div>
      </div>

      {/* ── Chart ──────────────────────────────────────────────────── */}
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart
          data={data}
          margin={{ top: 12, right: 16, left: 0, bottom: 0 }}
          onClick={(e: any) => {
            // recharts surfaces activeLabel on click events
            if (!e || !e.activeLabel) return;
            const m = /Year (\d)/.exec(e.activeLabel);
            if (!m) return;
            const yr = Number(m[1]);
            setPinnedYear((prev) => (prev === yr ? null : yr));
          }}
        >
          <defs>
            <linearGradient id="cumGradInteractive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={ORANGE} stopOpacity={0.55} />
              <stop offset="100%" stopColor={ORANGE} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis
            dataKey="year"
            tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 12, fontFamily: FONT }}
            axisLine={{ stroke: "rgba(255,255,255,0.15)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11, fontFamily: FONT }}
            axisLine={{ stroke: "rgba(255,255,255,0.15)" }}
            tickLine={false}
            tickFormatter={tickFormatter}
            width={70}
          />
          <Tooltip
            cursor={{ fill: "rgba(249,115,22,0.08)" }}
            contentStyle={{
              background: "#0B0B12",
              border: "1px solid rgba(249,115,22,0.35)",
              borderRadius: 10,
              fontFamily: FONT,
              fontSize: 12,
              color: "white",
            }}
            labelStyle={{ color: ORANGE, fontWeight: 700 }}
            formatter={(value: number, name: string) => {
              const m =
                name === "cumulative"
                  ? "Cumulative Net"
                  : name === "netProfit"
                  ? "Year Net Profit"
                  : name === "revenue"
                  ? "Year Revenue"
                  : name === "roiPct"
                  ? "Year ROI %"
                  : name;
              const formatted =
                name === "roiPct" ? fmtPct(Number(value), 1) : fmtExecUSD(Number(value));
              return [formatted, m];
            }}
          />
          <ReferenceLine y={0} stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />
          {pinnedYear && (
            <ReferenceLine
              x={`Year ${pinnedYear}`}
              stroke={ORANGE_LIGHT}
              strokeDasharray="4 4"
              strokeWidth={1.5}
            />
          )}

          {(viewMode === "cumulative" || viewMode === "both") && metric !== "roi" && (
            <Area
              type="monotone"
              dataKey="cumulative"
              stroke={ORANGE}
              strokeWidth={2.5}
              fill="url(#cumGradInteractive)"
              dot={{ fill: ORANGE, r: 4 }}
              activeDot={{ r: 6, fill: ORANGE_LIGHT }}
            />
          )}

          {(viewMode === "yearly" || viewMode === "both") && metric !== "roi" && (
            <Bar
              dataKey={yearlyKey as string}
              fill={metric === "revenue" ? "rgba(96,165,250,0.55)" : GREEN}
              radius={[6, 6, 0, 0]}
              barSize={22}
            />
          )}

          {metric === "roi" && (
            <Line
              type="monotone"
              dataKey="roiPct"
              stroke={BLUE}
              strokeWidth={2.5}
              dot={{ fill: BLUE, r: 4 }}
              activeDot={{ r: 6, fill: "#93C5FD" }}
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>

      {/* ── Legend + click hint ────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 18,
          marginTop: 10,
          fontFamily: FONT,
          fontSize: 11.5,
          color: "rgba(255,255,255,0.6)",
          justifyContent: "center",
        }}
      >
        {(viewMode === "cumulative" || viewMode === "both") && metric !== "roi" && (
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 12, height: 4, background: ORANGE, borderRadius: 2 }} />{" "}
            Cumulative net
          </span>
        )}
        {(viewMode === "yearly" || viewMode === "both") && metric !== "roi" && (
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                width: 12,
                height: 10,
                background: metric === "revenue" ? "rgba(96,165,250,0.6)" : GREEN,
                borderRadius: 2,
              }}
            />{" "}
            {yearlyLabel}
          </span>
        )}
        {metric === "roi" && (
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 12, height: 4, background: BLUE, borderRadius: 2 }} /> ROI %
            per year
          </span>
        )}
        <span
          style={{
            color: pinnedYear ? "#fed7aa" : "rgba(255,255,255,0.45)",
            fontWeight: pinnedYear ? 700 : 500,
          }}
        >
          {pinnedYear ? `Year ${pinnedYear} pinned — click again to unpin` : "Click any year for detail"}
        </span>
      </div>

      {/* ── Year detail panel ──────────────────────────────────────── */}
      {pinned && (
        <div
          data-testid="exec-chart-year-detail"
          style={{
            marginTop: 18,
            padding: "16px 18px",
            borderRadius: 14,
            background:
              "linear-gradient(135deg, rgba(249,115,22,0.10), rgba(234,88,12,0.04))",
            border: "1px solid rgba(249,115,22,0.35)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: 12,
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 700,
                fontSize: 20,
                color: "white",
              }}
            >
              Year {pinned.year} detail
            </div>
            <button
              type="button"
              onClick={() => setPinnedYear(null)}
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.18)",
                borderRadius: 100,
                color: "rgba(255,255,255,0.7)",
                fontFamily: FONT,
                fontSize: 11.5,
                fontWeight: 600,
                padding: "4px 12px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: 12,
            }}
          >
            <DetailStat
              label={memberLabel}
              value={pinned.members.toLocaleString()}
              delta={prevYear ? deltaPct(prevYear.members, pinned.members) : null}
            />
            <DetailStat
              label="Revenue"
              value={fmtExecUSD(pinned.incrementalRevenue)}
              delta={prevYear ? deltaPct(prevYear.incrementalRevenue, pinned.incrementalRevenue) : null}
            />
            <DetailStat
              label="Variable cost"
              value={fmtExecUSD(pinned.variableCost)}
            />
            <DetailStat
              label="Net profit"
              value={fmtExecUSD(pinned.netProfit)}
              delta={prevYear ? deltaPct(prevYear.netProfit, pinned.netProfit) : null}
              highlight
            />
            <DetailStat label="ROI" value={fmtPct(pinned.roiPct, 0)} />
            <DetailStat
              label="Cumulative net"
              value={fmtExecUSD(pinned.cumulativeNetProfit)}
              highlight
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────

function SegmentedToggle({
  value,
  onChange,
  options,
  testId,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { id: string; label: string }[];
  testId?: string;
}) {
  return (
    <div
      data-testid={testId}
      style={{
        display: "inline-flex",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 100,
        padding: 3,
        fontFamily: FONT,
        fontSize: 12,
        fontWeight: 700,
      }}
    >
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            data-testid={testId ? `${testId}-${o.id}` : undefined}
            onClick={() => onChange(o.id)}
            style={{
              padding: "6px 14px",
              borderRadius: 100,
              border: "none",
              cursor: "pointer",
              background: active
                ? "linear-gradient(135deg, #F97316, #EA580C)"
                : "transparent",
              color: active ? "white" : "rgba(255,255,255,0.65)",
              transition: "all 0.18s ease",
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function DetailStat({
  label,
  value,
  delta,
  highlight,
}: {
  label: string;
  value: string;
  delta?: { pct: number; positive: boolean } | null;
  highlight?: boolean;
}) {
  return (
    <div
      style={{
        padding: "10px 12px",
        borderRadius: 10,
        background: highlight ? "rgba(249,115,22,0.10)" : "rgba(255,255,255,0.04)",
        border: highlight
          ? "1px solid rgba(249,115,22,0.35)"
          : "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 10,
          letterSpacing: 1.2,
          fontWeight: 700,
          textTransform: "uppercase",
          color: highlight ? "#fed7aa" : "rgba(255,255,255,0.5)",
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 18,
          fontWeight: 700,
          color: "white",
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
      {delta && (
        <div
          style={{
            marginTop: 4,
            fontFamily: FONT,
            fontSize: 11,
            color: delta.positive ? "#86EFAC" : "#FCA5A5",
            fontWeight: 600,
          }}
        >
          {delta.positive ? "▲" : "▼"} {Math.abs(delta.pct).toFixed(0)}% vs prior year
        </div>
      )}
    </div>
  );
}

function deltaPct(prev: number, curr: number): { pct: number; positive: boolean } | null {
  if (!Number.isFinite(prev) || prev === 0) return null;
  const pct = ((curr - prev) / Math.abs(prev)) * 100;
  return { pct, positive: pct >= 0 };
}
