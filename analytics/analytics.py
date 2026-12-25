"""Expense analytics service (Python): category totals, balance, top spend.
Reads transactions JSON (exported from the app/API) and prints a report.
Usage: python3 analytics/analytics.py transactions.json
"""
import json, sys
from collections import defaultdict
def summarize(txs):
    income = sum(t["amount"] for t in txs if t["type"] == "income")
    expense = sum(t["amount"] for t in txs if t["type"] == "expense")
    by_cat = defaultdict(float)
    for t in txs:
        if t["type"] == "expense": by_cat[t["category"]] += t["amount"]
    top = max(by_cat, key=by_cat.get) if by_cat else None
    return {"income": income, "expense": expense, "balance": income - expense,
            "by_category": dict(by_cat), "top_category": top}
if __name__ == "__main__":
    data = json.load(open(sys.argv[1])) if len(sys.argv) > 1 else []
    print(json.dumps(summarize(data), indent=2))
