import { OverdueClient, formatEUR } from "@/lib/kpis";

export default function TopOverdueTable({ data }: { data: OverdueClient[] }) {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: "var(--surface-1)", border: "1px solid var(--border)" }}
    >
      <h3 className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
        Top clientes com maior valor vencido
      </h3>
      <table className="tabular-nums mt-4 w-full text-sm">
        <thead>
          <tr style={{ color: "var(--text-muted)" }}>
            <th className="pb-2 text-left font-medium">Cliente</th>
            <th className="pb-2 text-left font-medium">Segmento</th>
            <th className="pb-2 text-left font-medium">País</th>
            <th className="pb-2 text-right font-medium">Valor vencido</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.client_name} style={{ borderTop: "1px solid var(--gridline)" }}>
              <td className="py-2" style={{ color: "var(--text-primary)" }}>
                {row.client_name}
              </td>
              <td className="py-2" style={{ color: "var(--text-secondary)" }}>
                {row.segment}
              </td>
              <td className="py-2" style={{ color: "var(--text-secondary)" }}>
                {row.country}
              </td>
              <td
                className="py-2 text-right font-medium"
                style={{ color: "var(--status-critical)" }}
              >
                {formatEUR(row.overdue_amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
