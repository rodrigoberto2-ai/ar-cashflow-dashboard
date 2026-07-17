"use client";

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CountryRow, formatEUR } from "@/lib/kpis";

const COUNTRY_COLORS = ["var(--series-1)", "var(--series-2)", "var(--series-3)", "var(--series-4)", "var(--series-5)"];

export default function CountryChart({ data }: { data: CountryRow[] }) {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: "var(--surface-1)", border: "1px solid var(--border)" }}
    >
      <h3 className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
        Facturación por país (mercado)
      </h3>
      <div className="mt-4 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 8, right: 40, bottom: 0, left: 8 }}>
            <CartesianGrid stroke="var(--gridline)" horizontal={false} />
            <XAxis
              type="number"
              stroke="var(--baseline)"
              tick={{ fill: "var(--text-muted)", fontSize: 12 }}
              tickFormatter={(v) => `${Math.round(v / 1000)}k`}
            />
            <YAxis
              type="category"
              dataKey="country"
              stroke="var(--baseline)"
              tick={{ fill: "var(--text-primary)", fontSize: 12 }}
              width={80}
            />
            <Tooltip
              contentStyle={{
                background: "var(--surface-1)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                color: "var(--text-primary)",
              }}
              formatter={(value: number) => formatEUR(value)}
            />
            <Bar dataKey="invoiced" radius={[0, 3, 3, 0]}>
              {data.map((d, i) => (
                <Cell key={d.country} fill={COUNTRY_COLORS[i % COUNTRY_COLORS.length]} />
              ))}
              <LabelList
                dataKey="invoiced"
                position="right"
                formatter={(v: number) => formatEUR(v)}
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
