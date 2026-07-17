"""
Lê clients.csv + invoices.csv e calcula os KPIs financeiros (DSO, aging, cash
flow mensal, risco por segmento/país) usados no dashboard. Escreve kpis.json.
"""
import csv
import json
from datetime import date, datetime, timedelta
from collections import defaultdict

BASE = r"C:\Users\User\OneDrive\Desktop\Portfolio\dashboard-financeiro\data"
TODAY = date(2026, 7, 16)


def parse_date(s):
    return datetime.strptime(s, "%Y-%m-%d").date() if s else None


with open(rf"{BASE}\clients.csv", encoding="utf-8") as f:
    clients = {row["client_id"]: row for row in csv.DictReader(f)}

with open(rf"{BASE}\invoices.csv", encoding="utf-8") as f:
    invoices = list(csv.DictReader(f))

for inv in invoices:
    inv["issue_date"] = parse_date(inv["issue_date"])
    inv["due_date"] = parse_date(inv["due_date"])
    inv["payment_date"] = parse_date(inv["payment_date"])
    inv["amount_eur"] = float(inv["amount_eur"])

# ---------- Cash flow + DSO mensal (janela móvel de 90 dias para DSO) ----------
def month_key(d):
    return f"{d.year:04d}-{d.month:02d}"


all_month_keys = sorted({month_key(inv["issue_date"]) for inv in invoices} |
                         {month_key(inv["payment_date"]) for inv in invoices if inv["payment_date"]})

monthly = {mk: {"month": mk, "invoiced": 0.0, "collected": 0.0} for mk in all_month_keys}

for inv in invoices:
    monthly[month_key(inv["issue_date"])]["invoiced"] += inv["amount_eur"]
    if inv["payment_date"]:
        monthly[month_key(inv["payment_date"])]["collected"] += inv["amount_eur"]

all_months = sorted(monthly.keys())

# DSO mensal: AR em aberto no fim do mês / receita faturada nos últimos 90 dias * 90
def ar_open_at(end_of_month_date):
    total = 0.0
    for inv in invoices:
        if inv["issue_date"] <= end_of_month_date and (
            inv["payment_date"] is None or inv["payment_date"] > end_of_month_date
        ):
            total += inv["amount_eur"]
    return total


def invoiced_last_90(end_of_month_date):
    start = end_of_month_date - timedelta(days=90)
    return sum(inv["amount_eur"] for inv in invoices if start < inv["issue_date"] <= end_of_month_date)


dso_series = []
for mk in all_months:
    y, m = map(int, mk.split("-"))
    if m == 12:
        eom = date(y, 12, 31)
    else:
        eom = date(y, m + 1, 1) - timedelta(days=1)
    if eom > TODAY:
        eom = TODAY
    ar = ar_open_at(eom)
    inv90 = invoiced_last_90(eom)
    dso = round((ar / inv90) * 90, 1) if inv90 > 0 else None
    dso_series.append({"month": mk, "dso": dso})

cash_flow = [{"month": mk, "invoiced": round(monthly[mk]["invoiced"], 0), "collected": round(monthly[mk]["collected"], 0)} for mk in all_months]

# ---------- Aging buckets (situación actual, facturas todavía pendientes) ----------
buckets = {"Al día": 0.0, "1-30 días": 0.0, "31-60 días": 0.0, "60+ días": 0.0}
bucket_counts = {k: 0 for k in buckets}
for inv in invoices:
    if inv["payment_date"] is not None:
        continue
    days_overdue = (TODAY - inv["due_date"]).days
    if days_overdue <= 0:
        b = "Al día"
    elif days_overdue <= 30:
        b = "1-30 días"
    elif days_overdue <= 60:
        b = "31-60 días"
    else:
        b = "60+ días"
    buckets[b] += inv["amount_eur"]
    bucket_counts[b] += 1

aging = [{"bucket": k, "amount": round(v, 0), "count": bucket_counts[k]} for k, v in buckets.items()]

# ---------- Por segmento ----------
seg_totals = defaultdict(lambda: {"invoiced": 0.0, "overdue": 0.0, "count": 0})
for inv in invoices:
    seg = clients[inv["client_id"]]["segment"]
    seg_totals[seg]["invoiced"] += inv["amount_eur"]
    seg_totals[seg]["count"] += 1
    if inv["payment_date"] is None and inv["due_date"] < TODAY:
        seg_totals[seg]["overdue"] += inv["amount_eur"]

by_segment = []
for seg in ["Enterprise", "PYME", "Startup"]:
    t = seg_totals[seg]
    by_segment.append({
        "segment": seg,
        "invoiced": round(t["invoiced"], 0),
        "overdue_pct": round((t["overdue"] / t["invoiced"]) * 100, 1) if t["invoiced"] else 0,
    })

# ---------- Por país ----------
country_totals = defaultdict(lambda: {"invoiced": 0.0, "overdue": 0.0})
for inv in invoices:
    c = clients[inv["client_id"]]["country"]
    country_totals[c]["invoiced"] += inv["amount_eur"]
    if inv["payment_date"] is None and inv["due_date"] < TODAY:
        country_totals[c]["overdue"] += inv["amount_eur"]

by_country = sorted(
    [{"country": c, "invoiced": round(t["invoiced"], 0),
      "overdue_pct": round((t["overdue"] / t["invoiced"]) * 100, 1) if t["invoiced"] else 0}
     for c, t in country_totals.items()],
    key=lambda x: -x["invoiced"],
)

# ---------- Top clientes com maior valor vencido ----------
client_overdue = defaultdict(float)
for inv in invoices:
    if inv["payment_date"] is None and inv["due_date"] < TODAY:
        client_overdue[inv["client_id"]] += inv["amount_eur"]

top_overdue = sorted(client_overdue.items(), key=lambda x: -x[1])[:8]
top_overdue_clients = [{
    "client_name": clients[cid]["client_name"],
    "segment": clients[cid]["segment"],
    "country": clients[cid]["country"],
    "overdue_amount": round(amt, 0),
} for cid, amt in top_overdue]

# ---------- Headline KPIs ----------
total_open = sum(inv["amount_eur"] for inv in invoices if inv["payment_date"] is None)
total_overdue = sum(inv["amount_eur"] for inv in invoices if inv["payment_date"] is None and inv["due_date"] < TODAY)
overdue_pct_current = round((total_overdue / total_open) * 100, 1) if total_open else 0
current_dso = next((d["dso"] for d in reversed(dso_series) if d["dso"] is not None), None)
prev_dso = dso_series[-4]["dso"] if len(dso_series) >= 4 else None
total_collected_ytd = sum(inv["amount_eur"] for inv in invoices if inv["payment_date"] and inv["payment_date"].year == 2026)

headline = {
    "dso_current": current_dso,
    "dso_prev": prev_dso,
    "overdue_pct_current": overdue_pct_current,
    "total_open_eur": round(total_open, 0),
    "total_overdue_eur": round(total_overdue, 0),
    "total_collected_ytd_eur": round(total_collected_ytd, 0),
    "as_of": TODAY.isoformat(),
}

output = {
    "headline": headline,
    "dso_trend": dso_series,
    "cash_flow": cash_flow,
    "aging": aging,
    "by_segment": by_segment,
    "by_country": by_country,
    "top_overdue_clients": top_overdue_clients,
}

with open(rf"{BASE}\kpis.json", "w", encoding="utf-8") as f:
    json.dump(output, f, ensure_ascii=False, indent=2)

print(json.dumps(headline, ensure_ascii=False, indent=2))
