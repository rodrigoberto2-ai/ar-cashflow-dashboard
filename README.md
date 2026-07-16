# AR & Cash Flow Analytics Dashboard

Dashboard de acompanhamento financeiro (Accounts Receivable / Cash Flow) construído
como projeto de portfólio, aplicando 6+ anos de experiência em análise financeira e
BI a um caso B2B com operação em Espanha e Europa (ES, PT, FR, DE, IT).

**[Ver demo ao vivo →](https://ar-cashflow-dashboard.vercel.app)**

## O que o dashboard responde

- **DSO (Days Sales Outstanding)** — está a demorar mais ou menos tempo a cobrar?
- **Aging** — quanto do valor em aberto está em risco (por faixa de atraso)?
- **Cash flow** — faturado vs. efetivamente cobrado, mês a mês
- **Risco por segmento e país** — onde concentrar esforço de cobrança?
- **Top devedores** — quem priorizar na negociação de pagamento

## Stack

- Next.js 15 (App Router) + TypeScript
- Recharts para visualização
- Tailwind CSS v4
- Dados pré-processados em Python (ETL) → JSON estático consumido pelo front-end

## Dados

O dataset (`data/clients.csv`, `data/invoices.csv`) é **sintético**, gerado para
espelhar um cenário realista de gestão de contas a receber — segmentação de
clientes (Enterprise/PYME/Startup), prazos de pagamento negociados, sazonalidade
e comportamento de pagamento (pontual, atrasado, incumprimento) variando por
perfil de risco. O script `scripts/gen_dataset.py` gera os CSVs; `scripts/compute_kpis.py`
calcula os KPIs (DSO, aging, cash flow mensal) e produz `data/kpis.json`.

### Fórmula de DSO usada

```
DSO = (Contas a Receber em aberto no fim do mês ÷ Faturação dos últimos 90 dias) × 90
```

## Rodar localmente

```bash
npm install
npm run dev
```

## Sobre este projeto

Feito por [Rodrigo Pinheiro Berto](https://github.com/rodrigoberto2-ai), Analista de
Datos em Madrid — Power BI, SQL, Python, AWS.
