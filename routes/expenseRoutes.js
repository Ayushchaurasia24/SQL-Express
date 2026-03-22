const express = require("express");
const router = express.Router();
const expenseController = require("../controllers/expenseController");

router.post("/add", expenseController.addExpense);
router.get("/get", expenseController.getExpenses);
router.delete("/delete/:id", expenseController.deleteExpense);
router.put("/update/:id", expenseController.updateExpense); // bonus

module.exports = router;