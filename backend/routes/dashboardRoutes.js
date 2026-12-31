
const express = require("express");
const router = express.Router();

const {
    getDashboardSummary
} = require("../controllers/dashboardController");

const isAuthenticated = require("../middleware/authMiddleware");

// Dashboard Summary API
router.get(
    "/summary",
    isAuthenticated,
    getDashboardSummary
);

module.exports = router;
