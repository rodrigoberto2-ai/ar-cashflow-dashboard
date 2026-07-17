"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { DsoPoint, formatMonth } from "@/lib/kpis";

export default function DsoTrendChart({ data }: { data: DsoPoint[] }) {
  const chartData = data
    .filter((d) => d.dso !== null)
    .map((d) => ({ ...d, monthLabel: formatMonth(d.month) }));

  return (
    <div
      className="rounded-xl p-5"
      style={{ background: "var(--surface-1)", border: "1px solid var(--border)" }}
    >
      <h3 className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
        DSO (Days Sales Outstanding) — tendencia mensual
      </h3>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 8, right: 12, bottom: 0, left: -12 }}>
            <CartesianGrid stroke="var(--gridline)" vertical={false} />
            <XAxis
              dataKey="monthLabel"
              stroke="var(--baseline)"
              tick={{ fill: "var(--text-muted)", fontSize: 12 }}
              interval={2}
            />
            <YAxis
              stroke="var(--baseline)"
              tick={{ fill: "var(--text-muted)", fontSize: 12 }}
              width={40}
              label={{ value: "días", angle: -90, position: "insideLeft", fill: "var(--text-muted)", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                background: "var(--surface-1)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                color: "var(--text-primary)",
              }}
              formatter={(value: number) => [`${value} días`, "DSO"]}
            />
            <Line
              type="monotone"
              dataKey="dso"
              stroke="var(--series-1)"
              strokeWidth={2}
              dot={{ r: 3, fill: "var(--series-1)" }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-xs" style={{ color: "var(--text-muted)" }}>
        DSO = (Cuentas por cobrar pendientes a fin de mes ÷ Facturación de los últimos 90 días) × 90
      </p>
    </div>
  );
}
