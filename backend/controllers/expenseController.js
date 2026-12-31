const Expense = require("../../database/Expense");

// Add Expense
exports.addExpense = async (req, res) => {
    try {
        const { title, category, amount, date, description } = req.body;

        if (!title || !category || amount === undefined || !date) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Amount must be greater than zero"
            });
        }

        const expense = await Expense.create({
            userId: req.session.userId,
            title: title.trim(),
            category,
            amount: Number(amount),
            date,
            description: description || ""
        });

        res.status(201).json({
            success: true,
            message: "Expense added successfully",
            expense
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Unable to add expense"
        });
    }
};


// Get All Expenses
exports.getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find({
            userId: req.session.userId
        }).sort({ date: -1 });

        res.json({
            success: true,
            expenses
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch expenses"
        });
    }
};


// Delete Expense
exports.deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findOneAndDelete({
            _id: req.params.id,
            userId: req.session.userId
        });

        if (!expense) {
            return res.status(404).json({
                success: false,
                message: "Expense not found"
            });
        }

        res.json({
            success: true,
            message: "Expense deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to delete expense"
        });
    }
};


// Update Expense
exports.updateExpense = async (req, res) => {
    try {
        const { title, category, amount, date, description } = req.body;

        const updates = {};

        if (title !== undefined) updates.title = title.trim();
        if (category !== undefined) updates.category = category;
        if (description !== undefined) updates.description = description;
        if (date !== undefined) updates.date = date;

        if (amount !== undefined) {
            if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid amount"
                });
            }

            updates.amount = Number(amount);
        }

        const expense = await Expense.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.session.userId
            },
            updates,
            { new: true, runValidators: true }
        );

        if (!expense) {
            return res.status(404).json({
                success: false,
                message: "Expense not found"
            });
        }

        res.json({
            success: true,
            message: "Expense updated successfully",
            expense
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to update expense"
        });
    }
};