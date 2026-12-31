
const express = require("express");
const router = express.Router();

const {
    analyzeExpenses
} = require("../controllers/aiController");

const isAuthenticated = require("../middleware/authMiddleware");

// AI Expense Analysis
router.get("/analyze", isAuthenticated, analyzeExpenses);

module.exports = router;
