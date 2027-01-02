from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict

from categorization import categorize_expense
from python_ai.analysis import analyze_expenses

app = FastAPI(
    title="AI Personal Finance API",
    description="Expense Categorization and Budget Analysis",
    version="1.0"
)


class ExpenseRequest(BaseModel):
    description: str


class Expense(BaseModel):
    amount: float
    category: str


class Budget(BaseModel):
    monthly_income: float
    allocations: Dict[str, float]


class AnalysisRequest(BaseModel):
    expenses: List[Expense]
    budget: Budget


@app.get("/")
def home():
    return {
        "message": "AI Personal Finance API is running successfully!"
    }


@app.post("/categorize")
def categorize(request: ExpenseRequest):
    try:
        return categorize_expense(request.description)
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))


@app.post("/analyze")
def analyze(request: AnalysisRequest):
    try:
        expenses = [
            expense.model_dump()
            for expense in request.expenses
        ]

        budget = request.budget.model_dump()

        return analyze_expenses(expenses, budget)

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))