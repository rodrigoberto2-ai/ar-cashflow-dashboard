import raw from "../../data/kpis.json";

export interface Headline {
  dso_current: number;
  dso_prev: number;
  overdue_pct_current: number;
  total_open_eur: number;
  total_overdue_eur: number;
  total_collected_ytd_eur: number;
  as_of: string;
}

export interface DsoPoint {
  month: string;
  dso: number | null;
}

export interface CashFlowPoint {
  month: string;
  invoiced: number;
  collected: number;
}

export interface AgingBucket {
  bucket: string;
  amount: number;
  count: number;
}

export interface SegmentRow {
  segment: string;
  invoiced: number;
  overdue_pct: number;
}

export interface CountryRow {
  country: string;
  invoiced: number;
  overdue_pct: number;
}

export interface OverdueClient {
  client_name: string;
  segment: string;
  country: string;
  overdue_amount: number;
}

export interface KpiData {
  headline: Headline;
  dso_trend: DsoPoint[];
  cash_flow: CashFlowPoint[];
  aging: AgingBucket[];
  by_segment: SegmentRow[];
  by_country: CountryRow[];
  top_overdue_clients: OverdueClient[];
}

export const kpis = raw as KpiData;

export function formatEUR(value: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatMonth(month: string): string {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString("es-ES", { month: "short", year: "2-digit" });
}
