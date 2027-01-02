from analysis import analyze_expenses

expenses = [
    {"amount": 200, "category": "Food"},
    {"amount": 500, "category": "Transportation"},
    {"amount": 1000, "category": "Shopping"},
    {"amount": 800, "category": "Bills"},
    {"amount": 300, "category": "Entertainment"},
    {"amount": 400, "category": "Education"}
]

budget = {
    "monthly_income": 20000,
    "allocations": {
        "Food": 20,
        "Transportation": 10,
        "Shopping": 15,
        "Bills": 20,
        "Entertainment": 10,
        "Education": 10,
        "Other": 15
    }
}

result = analyze_expenses(expenses, budget)

print("===== PERSONAL FINANCE ANALYSIS =====")

print("\nMonthly Income:", result["monthly_income"])
print("Total Expenses:", result["total_expense"])
print("Savings:", result["savings"])

print("\n===== CATEGORY-WISE SUMMARY =====")

for category, details in result["category_summary"].items():
    print("\nCategory:", category)
    print("Allocated:", details["allocated"])
    print("Spent:", details["spent"])
    print("Remaining:", details["remaining"])

print("\n===== FINANCIAL SUGGESTIONS =====")

for suggestion in result["suggestions"]:
    print("-", suggestion)