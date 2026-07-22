/**
 * YearByYearTable — boardroom-style 5-year P&L table.
 *
 * Shared between all three calculators in Executive Mode (step 5).
 */
import type { ForecastYear } from "@shared/executiveRoiForecast";
import { fmtExecUSDFull, fmtPct } from "@shared/executiveRoiForecast";

interface Props {
  years: ForecastYear[];
  /**
   * What the "members" column should be labeled.
   * Site ROI: "New Customers" — Audit: "New Leads" — Partner: "Referrals"
   */
  memberLabel?: string;
  /**
   * Whether to render the Active column. For partner earnings (where every
   * referral is "live" in our model) we hide it.
   */
  showActive?: boolean;
}

const FONT = "'Plus Jakarta Sans', sans-serif";

export default function YearByYearTable({
  years,
  memberLabel = "Members",
  showActive = true,
}: Props) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 12,
        overflow: "hidden",
        fontFamily: FONT,
      }}
      data-testid="exec-wizard-year-table"
    >
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: "rgba(249,115,22,0.08)" }}>
            <Th>Year</Th>
            <Th>{memberLabel}</Th>
            {showActive && <Th>Active</Th>}
            <Th right>Revenue</Th>
            <Th right>Net Profit</Th>
            <Th right>ROI %</Th>
            <Th right>Cumulative</Th>
          </tr>
        </thead>
        <tbody>
          {years.map(y => {
            const isPositive = y.cumulativeNetProfit >= 0;
            return (
              <tr
                key={y.year}
                style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                data-testid={`exec-wizard-year-row-${y.year}`}
              >
                <Td bold>Year {y.year}</Td>
                <Td>{y.members.toLocaleString()}</Td>
                {showActive && <Td>{y.activeMembers.toLocaleString()}</Td>}
                <Td right>{fmtExecUSDFull(y.incrementalRevenue)}</Td>
                <Td right color={y.netProfit >= 0 ? "#10B981" : "#EF4444"}>
                  {fmtExecUSDFull(y.netProfit)}
                </Td>
                <Td right>{fmtPct(y.roiPct, 0)}</Td>
                <Td right color={isPositive ? "#F97316" : "rgba(255,255,255,0.6)"} bold>
                  {fmtExecUSDFull(y.cumulativeNetProfit)}
                </Td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Th({ children, right }: { children: React.ReactNode; right?: boolean }) {
  return (
    <th
      style={{
        textAlign: right ? "right" : "left",
        padding: "12px 14px",
        fontWeight: 700,
        fontSize: 10.5,
        letterSpacing: 1.2,
        textTransform: "uppercase",
        color: "rgba(249,115,22,0.9)",
      }}
    >
      {children}
    </th>
  );
}

function Td({
  children,
  right,
  bold,
  color,
}: {
  children: React.ReactNode;
  right?: boolean;
  bold?: boolean;
  color?: string;
}) {
  return (
    <td
      style={{
        textAlign: right ? "right" : "left",
        padding: "11px 14px",
        fontWeight: bold ? 700 : 500,
        color: color || "rgba(255,255,255,0.85)",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {children}
    </td>
  );
}
