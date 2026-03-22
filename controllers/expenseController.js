const Expense = require("../models/expense");

// CREATE
exports.addExpense = async (req, res) => {
  try {
    const { amount, description, category } = req.body;

    const expense = await Expense.create({
      amount,
      description,
      category,
    });

    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET ALL
exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.findAll();
    res.json(expenses);
  } catch (err) {
    res.status(500).json(err);
  }
};

// DELETE
exports.deleteExpense = async (req, res) => {
  try {
    const id = req.params.id;
    await Expense.destroy({ where: { id } });
    res.send("Deleted");
  } catch (err) {
    res.status(500).json(err);
  }
};

// BONUS: UPDATE
exports.updateExpense = async (req, res) => {
  try {
    const id = req.params.id;
    const { amount, description, category } = req.body;

    await Expense.update(
      { amount, description, category },
      { where: { id } }
    );

    res.send("Updated");
  } catch (err) {
    res.status(500).json(err);
  }
};