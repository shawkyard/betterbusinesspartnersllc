/**
 * TrajectoryChart — 5-year visual of net profit + cumulative net.
 *
 * Reused by all three calculators in Executive Mode (steps 4 & 5).
 * Renders a composed Recharts chart with:
 *   - Area: cumulative net profit (the "wealth curve")
 *   - Bars: per-year net profit (yearly snapshot)
 *
 * Dark theme, orange accent.
 */
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import type { ForecastYear } from "@shared/executiveRoiForecast";
import { fmtExecUSD } from "@shared/executiveRoiForecast";

interface Props {
  years: ForecastYear[];
  height?: number;
  title?: string;
}

const FONT = "'Plus Jakarta Sans', sans-serif";

export default function TrajectoryChart({ years, height = 280, title }: Props) {
  const data = years.map(y => ({
    year: `Year ${y.year}`,
    netProfit: Math.round(y.netProfit),
    cumulative: Math.round(y.cumulativeNetProfit),
  }));

  return (
    <div data-testid="exec-wizard-trajectory-chart">
      {title && (
        <div
          style={{
            fontSize: 11,
            letterSpacing: 1.4,
            fontWeight: 700,
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
            marginBottom: 10,
            fontFamily: FONT,
          }}
        >
          {title}
        </div>
      )}
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="cumGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F97316" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#F97316" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis
            dataKey="year"
            tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12, fontFamily: FONT }}
            axisLine={{ stroke: "rgba(255,255,255,0.15)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11, fontFamily: FONT }}
            axisLine={{ stroke: "rgba(255,255,255,0.15)" }}
            tickLine={false}
            tickFormatter={(v) => fmtExecUSD(Number(v))}
            width={70}
          />
          <Tooltip
            cursor={{ fill: "rgba(249,115,22,0.06)" }}
            contentStyle={{
              background: "#0B0B12",
              border: "1px solid rgba(249,115,22,0.35)",
              borderRadius: 10,
              fontFamily: FONT,
              fontSize: 12,
              color: "white",
            }}
            labelStyle={{ color: "#F97316", fontWeight: 700 }}
            formatter={(value: number, name: string) => {
              const label =
                name === "cumulative"
                  ? "Cumulative Net"
                  : name === "netProfit"
                  ? "Year Net Profit"
                  : name;
              return [fmtExecUSD(Number(value)), label];
            }}
          />
          <ReferenceLine y={0} stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />
          <Area
            type="monotone"
            dataKey="cumulative"
            stroke="#F97316"
            strokeWidth={2.5}
            fill="url(#cumGrad)"
            dot={{ fill: "#F97316", r: 4 }}
            activeDot={{ r: 6, fill: "#FB923C" }}
          />
          <Bar dataKey="netProfit" fill="rgba(16,185,129,0.55)" radius={[6, 6, 0, 0]} barSize={22} />
        </ComposedChart>
      </ResponsiveContainer>
      <div
        style={{
          display: "flex",
          gap: 18,
          marginTop: 10,
          fontFamily: FONT,
          fontSize: 11.5,
          color: "rgba(255,255,255,0.6)",
          justifyContent: "center",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 12, height: 4, background: "#F97316", borderRadius: 2 }} /> Cumulative net
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 12, height: 10, background: "rgba(16,185,129,0.6)", borderRadius: 2 }} />{" "}
          Year-by-year net
        </span>
      </div>
    </div>
  );
}
