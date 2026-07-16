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
          Projeto de portfólio · Analista de Datos
        </p>
        <h1 className="mt-1 text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
          Contas a Receber &amp; Cash Flow — Analytics
        </h1>
        <p className="mt-2 max-w-3xl text-sm" style={{ color: "var(--text-secondary)" }}>
          Dashboard de acompanhamento de DSO, aging e risco de incumprimento para uma
          operação B2B em Espanha e Europa (dataset sintético, modelado a partir de
          cenários reais de gestão financeira). Dados a{" "}
          {new Date(headline.as_of).toLocaleDateString("pt-PT")}.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="DSO atual"
          value={`${headline.dso_current} dias`}
          delta={{
            text: `${dsoDelta > 0 ? "+" : ""}${dsoDelta.toFixed(1)} dias vs. trimestre anterior`,
            tone: dsoDelta > 0 ? "critical" : "good",
          }}
        />
        <StatTile
          label="% faturas vencidas (em aberto)"
          value={`${headline.overdue_pct_current}%`}
          delta={{ text: "do total em aberto", tone: "neutral" }}
        />
        <StatTile label="Total em aberto" value={formatEUR(headline.total_open_eur)} />
        <StatTile
          label="Vencido (risco de incumprimento)"
          value={formatEUR(headline.total_overdue_eur)}
          delta={{ text: "requer ação de cobrança", tone: "critical" }}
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
        Dataset sintético gerado para fins de portfólio — metodologia de DSO, aging e
        segmentação de risco espelha processos reais de gestão de contas a receber.
        Construído com Next.js, TypeScript e Recharts.{" "}
        <a
          href="https://github.com/rodrigoberto2-ai"
          className="underline"
          style={{ color: "var(--series-1)" }}
        >
          Ver código no GitHub
        </a>
      </footer>
    </main>
  );
}
