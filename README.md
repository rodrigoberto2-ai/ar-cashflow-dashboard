# AR & Cash Flow Analytics Dashboard

Dashboard de seguimiento financiero (Accounts Receivable / Cash Flow) construido
como proyecto de portfolio, aplicando 6+ años de experiencia en análisis financiero y
BI a un caso B2B con operación en España y Europa (ES, PT, FR, DE, IT).

**[Ver demo en vivo →](https://ar-cashflow-dashboard.vercel.app)**

## Qué responde el dashboard

- **DSO (Days Sales Outstanding)** — ¿se está tardando más o menos en cobrar?
- **Aging** — ¿cuánto del valor pendiente está en riesgo (por tramo de retraso)?
- **Cash flow** — facturado vs. efectivamente cobrado, mes a mes
- **Riesgo por segmento y país** — ¿dónde concentrar el esfuerzo de cobro?
- **Top deudores** — a quién priorizar en la negociación de pago

## Stack

- Next.js 15 (App Router) + TypeScript
- Recharts para visualización
- Tailwind CSS v4
- Datos preprocesados en Python (ETL) → JSON estático consumido por el front-end

## Datos

El dataset (`data/clients.csv`, `data/invoices.csv`) es **sintético**, generado para
reflejar un escenario realista de gestión de cuentas por cobrar — segmentación de
clientes (Enterprise/PYME/Startup), plazos de pago negociados, estacionalidad
y comportamiento de pago (puntual, tardío, impago) variando según
el perfil de riesgo. El script `scripts/gen_dataset.py` genera los CSVs; `scripts/compute_kpis.py`
calcula los KPIs (DSO, aging, cash flow mensual) y produce `data/kpis.json`.

### Fórmula de DSO utilizada

```
DSO = (Cuentas por cobrar pendientes a fin de mes ÷ Facturación de los últimos 90 días) × 90
```

## Ejecutar en local

```bash
npm install
npm run dev
```

## Sobre este proyecto

Hecho por [Rodrigo Pinheiro Berto](https://github.com/rodrigoberto2-ai), Analista de
Datos en Madrid — Power BI, SQL, Python, AWS.
