const express = require("express");
const app = express();
app.use(express.json());

// In-memory expense list
const expenses = [
  { id: 1, title: "Food", amount: 250 },
  { id: 2, title: "Transport", amount: 100 },
  { id: 3, title: "Shopping", amount: 650 },
  { id: 4, title: "Bills", amount: 300 }
];

// API to return total expense sum
app.get("/expenses/total", (req, res) => {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  res.json({
    totalExpense: total
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
