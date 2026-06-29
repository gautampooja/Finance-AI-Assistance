const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const payrollController = require("../controllers/payrollController");

router.get("/", auth, payrollController.getPayroll);

module.exports = router;