"use client";

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AgingBucket, formatEUR } from "@/lib/kpis";

const BUCKET_COLOR: Record<string, string> = {
  "Al día": "var(--status-good)",
  "1-30 días": "var(--status-warning)",
  "31-60 días": "var(--status-serious)",
  "60+ días": "var(--status-critical)",
};

export default function AgingChart({ data }: { data: AgingBucket[] }) {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: "var(--surface-1)", border: "1px solid var(--border)" }}
    >
      <h3 className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
        Aging de cuentas por cobrar (facturas pendientes, por retraso)
      </h3>
      <div className="mt-4 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 8, right: 24, bottom: 0, left: 8 }}>
            <CartesianGrid stroke="var(--gridline)" horizontal={false} />
            <XAxis
              type="number"
              stroke="var(--baseline)"
              tick={{ fill: "var(--text-muted)", fontSize: 12 }}
              tickFormatter={(v) => `${Math.round(v / 1000)}k`}
            />
            <YAxis
              type="category"
              dataKey="bucket"
              stroke="var(--baseline)"
              tick={{ fill: "var(--text-primary)", fontSize: 12 }}
              width={90}
            />
            <Tooltip
              contentStyle={{
                background: "var(--surface-1)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                color: "var(--text-primary)",
              }}
              formatter={(value: number, _n, item) => [
                `${formatEUR(value)} · ${item.payload.count} facturas`,
                "Valor pendiente",
              ]}
            />
            <Bar dataKey="amount" radius={[0, 3, 3, 0]}>
              {data.map((d) => (
                <Cell key={d.bucket} fill={BUCKET_COLOR[d.bucket] ?? "var(--series-1)"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex flex-wrap gap-3 text-xs" style={{ color: "var(--text-secondary)" }}>
        {data.map((d) => (
          <span key={d.bucket} className="flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: BUCKET_COLOR[d.bucket] }}
            />
            {d.bucket}: {formatEUR(d.amount)}
          </span>
        ))}
      </div>
    </div>
  );
}
