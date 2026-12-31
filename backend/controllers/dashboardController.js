
const Expense = require("../../database/Expense");
const Budget = require("../../database/Budget");

exports.getDashboardSummary = async (req, res) => {
    try {
        const userId = req.session.userId;

        const now = new Date();

        // Current month date range
        const startDate = new Date(
            now.getFullYear(),
            now.getMonth(),
            1
        );

        const endDate = new Date(
            now.getFullYear(),
            now.getMonth() + 1,
            1
        );

        const monthName = now.toLocaleString("en-US", {
            month: "long"
        });

        // Fetch all user expenses
        const expenses = await Expense.find({
            userId
        }).sort({ date: -1 });

        // Current month expenses
        const monthlyExpenses = expenses.filter(expense => {
            const expenseDate = new Date(expense.date);

            return (
                expenseDate >= startDate &&
                expenseDate < endDate
            );
        });

        // Calculate total expenses
        const totalExpenses = expenses.reduce(
            (total, expense) => total + Number(expense.amount),
            0
        );

        // Calculate monthly expenses
        const currentMonthExpenses = monthlyExpenses.reduce(
            (total, expense) => total + Number(expense.amount),
            0
        );

        // Fetch current month budgets
        const budgets = await Budget.find({
            userId,
            month: monthName,
            year: now.getFullYear()
        });

        const totalBudget = budgets.reduce(
            (total, budget) => total + Number(budget.amount),
            0
        );

        // Calculate remaining budget
        const remainingBudget =
            totalBudget - currentMonthExpenses;

        // Category-wise spending
        const categoryMap = {};

        monthlyExpenses.forEach(expense => {
            const category = expense.category;

            categoryMap[category] =
                (categoryMap[category] || 0) +
                Number(expense.amount);
        });

        const categoryWiseSpending = Object.entries(
            categoryMap
        ).map(([category, amount]) => ({
            category,
            amount
        }));

        // Recent 5 transactions
        const recentTransactions = expenses
            .slice(0, 5)
            .map(expense => ({
                id: expense._id,
                title: expense.title,
                category: expense.category,
                amount: expense.amount,
                date: expense.date
            }));

        res.status(200).json({
            success: true,
            message: "Dashboard summary fetched successfully",

            summary: {
                totalExpenses,
                currentMonthExpenses,
                totalBudget,
                remainingBudget,
                categoryWiseSpending,
                recentTransactions
            }
        });

    } catch (error) {
        console.error("Dashboard Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch dashboard summary"
        });
    }
};
