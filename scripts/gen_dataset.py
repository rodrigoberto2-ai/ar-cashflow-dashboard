"""
Gera um dataset sintético de Contas a Receber (Accounts Receivable) e Cash Flow
para uma empresa B2B fictícia operando em Espanha e Europa (ES, PT, FR, DE, IT),
inspirado no cenário real de gestão financeira (negociação de prazos, risco de
incumprimento, seguimento de KPIs) descrito no CV do Rodrigo.

Usa apenas stdlib (csv, random, datetime) - sem dependências externas.
"""
import csv
import random
from datetime import date, timedelta

random.seed(42)

OUT_DIR = r"C:\Users\User\OneDrive\Desktop\Portfolio"
TARGETS = [
    rf"{OUT_DIR}\dashboard-financeiro\data",
    rf"{OUT_DIR}\powerbi-ar-cashflow\data",
]

COUNTRIES = ["España", "Portugal", "Francia", "Alemania", "Italia"]
COUNTRY_WEIGHTS = [0.42, 0.18, 0.16, 0.14, 0.10]
SEGMENTS = ["Enterprise", "PYME", "Startup"]
SEGMENT_WEIGHTS = [0.25, 0.50, 0.25]
# prazo de pagamento negociado (dias) e "qualidade" de pagador (afeta atraso/probabilidade de default)
SEGMENT_TERMS = {"Enterprise": 60, "PYME": 30, "Startup": 15}
SEGMENT_RISK = {"Enterprise": 0.04, "PYME": 0.09, "Startup": 0.16}  # prob. de atraso severo/incumprimento

FIRST_WORDS = ["Nova", "Ibérica", "Atlántico", "Global", "Norte", "Sur", "Central",
               "Prime", "Digital", "Urban", "Meridian", "Vértice", "Horizonte", "Aurora"]
SECOND_WORDS = ["Consulting", "Retail", "Logística", "Tech", "Servicios", "Salud",
                "Educación", "Distribución", "Textil", "Alimentaria", "Industrial", "Media"]

N_CLIENTS = 55
clients = []
for i in range(1, N_CLIENTS + 1):
    segment = random.choices(SEGMENTS, weights=SEGMENT_WEIGHTS)[0]
    country = random.choices(COUNTRIES, weights=COUNTRY_WEIGHTS)[0]
    name = f"{random.choice(FIRST_WORDS)} {random.choice(SECOND_WORDS)} {i:03d}"
    terms = SEGMENT_TERMS[segment] + random.choice([-5, 0, 0, 5, 10])
    terms = max(10, terms)
    clients.append({
        "client_id": f"C{i:03d}",
        "client_name": name,
        "segment": segment,
        "country": country,
        "payment_terms_days": terms,
        "risk_base": SEGMENT_RISK[segment],
    })

START = date(2024, 7, 1)
END = date(2026, 6, 30)
TODAY = date(2026, 7, 16)  # data "atual" da simulação, alinhada à data real de hoje

def month_range(start, end):
    d = date(start.year, start.month, 1)
    months = []
    while d <= end:
        months.append(d)
        if d.month == 12:
            d = date(d.year + 1, 1, 1)
        else:
            d = date(d.year, d.month + 1, 1)
    return months

months = month_range(START, END)
# sazonalidade + tendência de crescimento leve ao longo do tempo
seasonality = {1: 0.85, 2: 0.90, 3: 1.05, 4: 1.0, 5: 1.05, 6: 0.95,
               7: 0.80, 8: 0.75, 9: 1.10, 10: 1.15, 11: 1.10, 12: 0.95}

invoices = []
invoice_seq = 1
for m_idx, month_start in enumerate(months):
    growth = 1.0 + (m_idx / len(months)) * 0.35  # cresce ~35% do início ao fim
    base_count = int(45 * seasonality[month_start.month] * growth)
    days_in_month = 28 if month_start.month == 2 else 30
    for _ in range(base_count):
        client = random.choice(clients)
        offset = random.randint(0, days_in_month - 1)
        issue_date = month_start + timedelta(days=offset)
        if issue_date > END:
            continue
        due_date = issue_date + timedelta(days=client["payment_terms_days"])

        segment = client["segment"]
        base_amount = {"Enterprise": 18000, "PYME": 6500, "Startup": 2200}[segment]
        amount = round(max(300, random.gauss(base_amount, base_amount * 0.35)), 2)

        # comportamento de pagamento
        risk = client["risk_base"]
        roll = random.random()
        if roll < risk * 0.35:
            # incumprimento (não pago até hoje, muito além do prazo)
            status_roll = "default"
        elif roll < risk:
            # pago mas com atraso significativo
            status_roll = "late"
        else:
            status_roll = "ontime"

        if status_roll == "ontime":
            delay = max(-5, round(random.gauss(-2, 5)))
            payment_date = due_date + timedelta(days=delay)
        elif status_roll == "late":
            delay = round(random.gauss(35, 15))
            delay = max(15, delay)
            payment_date = due_date + timedelta(days=delay)
        else:
            payment_date = None  # ainda não pago / incumprimento

        if payment_date is not None and payment_date > TODAY:
            payment_date = None  # ainda não venceu o pagamento simulado até "hoje"

        if payment_date is not None:
            status = "Paga"
        elif due_date < TODAY:
            status = "Vencida"
        else:
            status = "Em Aberto"

        invoices.append({
            "invoice_id": f"INV-{invoice_seq:05d}",
            "client_id": client["client_id"],
            "issue_date": issue_date.isoformat(),
            "due_date": due_date.isoformat(),
            "payment_date": payment_date.isoformat() if payment_date else "",
            "amount_eur": amount,
            "status": status,
        })
        invoice_seq += 1

for target in TARGETS:
    with open(rf"{target}\clients.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["client_id", "client_name", "segment", "country", "payment_terms_days"])
        w.writeheader()
        for c in clients:
            w.writerow({k: c[k] for k in ["client_id", "client_name", "segment", "country", "payment_terms_days"]})

    with open(rf"{target}\invoices.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["invoice_id", "client_id", "issue_date", "due_date",
                                           "payment_date", "amount_eur", "status"])
        w.writeheader()
        for inv in invoices:
            w.writerow(inv)

print(f"Clientes: {len(clients)} | Faturas: {len(invoices)}")
print(f"Escrito em: {TARGETS}")
