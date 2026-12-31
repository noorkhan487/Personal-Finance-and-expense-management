const express = require("express");
const router = express.Router();

const {
    addBudget,
    getBudgets,
    updateBudget,
    deleteBudget
} = require("../controllers/budgetController");

const isAuthenticated = require("../middleware/authMiddleware");

router.post("/", isAuthenticated, addBudget);
router.get("/", isAuthenticated, getBudgets);
router.put("/:id", isAuthenticated, updateBudget);
router.delete("/:id", isAuthenticated, deleteBudget);

module.exports = router;