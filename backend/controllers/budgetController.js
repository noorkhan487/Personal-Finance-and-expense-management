const Budget = require("../../database/Budget");

// Add Budget
exports.addBudget = async (req, res) => {
    try {
        const { category, amount, month, year } = req.body;

        if (!category || amount === undefined || !month || !year) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid budget amount"
            });
        }

        const budget = await Budget.create({
            userId: req.session.userId,
            category,
            amount: Number(amount),
            month,
            year: Number(year)
        });

        res.status(201).json({
            success: true,
            message: "Budget created successfully",
            budget
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Unable to create budget"
        });
    }
};


// Get Budgets
exports.getBudgets = async (req, res) => {
    try {
        const budgets = await Budget.find({
            userId: req.session.userId
        });

        res.json({
            success: true,
            budgets
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch budgets"
        });
    }
};


// Update Budget
exports.updateBudget = async (req, res) => {
    try {
        const { category, amount, month, year } = req.body;

        const updates = {};

        if (category !== undefined) updates.category = category;
        if (month !== undefined) updates.month = month;
        if (year !== undefined) updates.year = Number(year);

        if (amount !== undefined) {
            if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid budget amount"
                });
            }

            updates.amount = Number(amount);
        }

        const budget = await Budget.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.session.userId
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!budget) {
            return res.status(404).json({
                success: false,
                message: "Budget not found"
            });
        }

        res.json({
            success: true,
            message: "Budget updated successfully",
            budget
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to update budget"
        });
    }
};


// Delete Budget
exports.deleteBudget = async (req, res) => {
    try {
        const budget = await Budget.findOneAndDelete({
            _id: req.params.id,
            userId: req.session.userId
        });

        if (!budget) {
            return res.status(404).json({
                success: false,
                message: "Budget not found"
            });
        }

        res.json({
            success: true,
            message: "Budget deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to delete budget"
        });
    }
};