
const Expense = require("../../database/Expense");

// AI Expense Analysis
exports.analyzeExpenses = async (req, res) => {
    try {
        const userId = req.session.userId;

        // Fetch user's expenses
        const expenses = await Expense.find({
            userId: userId
        }).sort({ date: -1 }).limit(500);

        if (expenses.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please add some expenses before AI analysis."
            });
        }

        // Prepare data for AI
        const expenseData = expenses.map(expense => ({
            title: expense.title,
            category: expense.category,
            amount: expense.amount,
            date: expense.date
        }));

        // Connect with Python AI service
        const aiResponse = await fetch(
            `${process.env.AI_SERVICE_URL}/analyze`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    expenses: expenseData
                }),
                signal: AbortSignal.timeout(15000)
            }
        );

        if (!aiResponse.ok) {
            throw new Error("AI service returned an error");
        }

        const analysis = await aiResponse.json();

        res.status(200).json({
            success: true,
            message: "AI analysis completed successfully",
            analysis
        });

    } catch (error) {
        console.error("AI Analysis Error:", error.message);

        res.status(503).json({
            success: false,
            message: "AI analysis is temporarily unavailable."
        });
    }
};
