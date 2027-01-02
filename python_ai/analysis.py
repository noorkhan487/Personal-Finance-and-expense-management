def analyze_expenses(expenses, budget):

    categories = [
        "Food",
        "Transportation",
        "Shopping",
        "Bills",
        "Entertainment",
        "Education",
        "Other"
    ]

    category_totals = {category: 0 for category in categories}
    total_expense = 0

    # Calculate total expenses category-wise
    for expense in expenses:
        amount = float(expense.get("amount", 0))
        category = expense.get("category", "Other")

        if amount < 0:
            raise ValueError("Expense cannot be negative.")

        if category not in categories:
            category = "Other"

        category_totals[category] += amount
        total_expense += amount

    # Get monthly income
    monthly_income = float(budget.get("monthly_income", 0))

    if monthly_income < 0:
        raise ValueError("Income cannot be negative.")

    allocations = budget.get("allocations", {})
    category_summary = {}

    # Calculate category budgets
    for category in categories:

        percentage = float(allocations.get(category, 0))

        if percentage < 0:
            raise ValueError("Budget percentage cannot be negative.")

        allocated = monthly_income * percentage / 100
        spent = category_totals[category]
        remaining = allocated - spent

        category_summary[category] = {
            "allocated": round(allocated, 2),
            "spent": round(spent, 2),
            "remaining": round(remaining, 2)
        }

    # Calculate savings
    savings = monthly_income - total_expense

    # Generate financial suggestions
    suggestions = []

    if savings < 0:
        suggestions.append(
            "Expenses are higher than income."
        )

    for category, details in category_summary.items():

        if details["remaining"] < 0:
            suggestions.append(
                f"You have exceeded your {category} budget."
            )

    if not suggestions:
        suggestions.append(
            "Good job! Spending is within budget."
        )

    return {
        "monthly_income": monthly_income,
        "total_expense": round(total_expense, 2),
        "savings": round(savings, 2),
        "category_summary": category_summary,
        "suggestions": suggestions
    }