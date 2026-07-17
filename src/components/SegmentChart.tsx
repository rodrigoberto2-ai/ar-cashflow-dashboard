"use client";

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { SegmentRow, formatEUR } from "@/lib/kpis";

const SEGMENT_COLOR: Record<string, string> = {
  Enterprise: "var(--series-1)",
  PYME: "var(--series-2)",
  Startup: "var(--series-3)",
};

export default function SegmentChart({ data }: { data: SegmentRow[] }) {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: "var(--surface-1)", border: "1px solid var(--border)" }}
    >
      <h3 className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
        Facturación y % vencido por segmento de cliente
      </h3>
      <div className="mt-4 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 12, bottom: 0, left: -12 }}>
            <CartesianGrid stroke="var(--gridline)" vertical={false} />
            <XAxis
              dataKey="segment"
              stroke="var(--baseline)"
              tick={{ fill: "var(--text-primary)", fontSize: 12 }}
            />
            <YAxis
              stroke="var(--baseline)"
              tick={{ fill: "var(--text-muted)", fontSize: 12 }}
              width={48}
              tickFormatter={(v) => `${Math.round(v / 1000)}k`}
            />
            <Tooltip
              contentStyle={{
                background: "var(--surface-1)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                color: "var(--text-primary)",
              }}
              formatter={(value: number, _n, item) => [
                `${formatEUR(value)} · ${item.payload.overdue_pct}% vencido`,
                "Facturado",
              ]}
            />
            <Bar dataKey="invoiced" radius={[3, 3, 0, 0]}>
              {data.map((d) => (
                <Cell key={d.segment} fill={SEGMENT_COLOR[d.segment]} />
              ))}
              <LabelList
                dataKey="overdue_pct"
                position="top"
                formatter={(v: number) => `${v}% vencido`}
                fill="var(--text-secondary)"
                fontSize={11}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
