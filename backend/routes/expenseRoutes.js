const express = require("express");
const router = express.Router();

const {
    addExpense,
    getExpenses,
    deleteExpense,
    updateExpense
} = require("../controllers/expenseController");

const isAuthenticated = require("../middleware/authMiddleware");

// Add expense
router.post("/", isAuthenticated, addExpense);

// Get all expenses
router.get("/", isAuthenticated, getExpenses);

// Update expense
router.put("/:id", isAuthenticated, updateExpense);

// Delete expense
router.delete("/:id", isAuthenticated, deleteExpense);

module.exports = router;