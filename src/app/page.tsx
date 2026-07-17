import StatTile from "@/components/StatTile";
import DsoTrendChart from "@/components/DsoTrendChart";
import CashFlowChart from "@/components/CashFlowChart";
import AgingChart from "@/components/AgingChart";
import SegmentChart from "@/components/SegmentChart";
import CountryChart from "@/components/CountryChart";
import TopOverdueTable from "@/components/TopOverdueTable";
import { kpis, formatEUR } from "@/lib/kpis";

export default function Home() {
  const { headline } = kpis;
  const dsoDelta = headline.dso_current - headline.dso_prev;

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="mb-8">
        <p className="text-sm font-medium" style={{ color: "var(--series-1)" }}>
          Proyecto de portfolio · Analista de Datos
        </p>
        <h1 className="mt-1 text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
          Cuentas por Cobrar &amp; Cash Flow — Analytics
        </h1>
        <p className="mt-2 max-w-3xl text-sm" style={{ color: "var(--text-secondary)" }}>
          Dashboard de seguimiento de DSO, aging y riesgo de impago para una
          operación B2B en España y Europa (dataset sintético, modelado a partir de
          escenarios reales de gestión financiera). Datos a{" "}
          {new Date(headline.as_of).toLocaleDateString("es-ES")}.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="DSO actual"
          value={`${headline.dso_current} días`}
          delta={{
            text: `${dsoDelta > 0 ? "+" : ""}${dsoDelta.toFixed(1)} días vs. trimestre anterior`,
            tone: dsoDelta > 0 ? "critical" : "good",
          }}
        />
        <StatTile
          label="% facturas vencidas (pendientes)"
          value={`${headline.overdue_pct_current}%`}
          delta={{ text: "del total pendiente", tone: "neutral" }}
        />
        <StatTile label="Total pendiente" value={formatEUR(headline.total_open_eur)} />
        <StatTile
          label="Vencido (riesgo de impago)"
          value={formatEUR(headline.total_overdue_eur)}
          delta={{ text: "requiere acción de cobro", tone: "critical" }}
        />
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <DsoTrendChart data={kpis.dso_trend} />
        <CashFlowChart data={kpis.cash_flow} />
      </section>

      <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AgingChart data={kpis.aging} />
        <SegmentChart data={kpis.by_segment} />
      </section>

      <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CountryChart data={kpis.by_country} />
        <TopOverdueTable data={kpis.top_overdue_clients} />
      </section>

      <footer className="mt-10 text-xs" style={{ color: "var(--text-muted)" }}>
        Dataset sintético generado con fines de portfolio — la metodología de DSO, aging y
        segmentación de riesgo refleja procesos reales de gestión de cuentas por cobrar.
        Construido con Next.js, TypeScript y Recharts.{" "}
        <a
          href="https://github.com/rodrigoberto2-ai"
          className="underline"
          style={{ color: "var(--series-1)" }}
        >
          Ver código en GitHub
        </a>
      </footer>
    </main>
  );
}
