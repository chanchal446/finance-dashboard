let transactions = JSON.parse(localStorage.getItem("data")) || [
  { date: "2026-03-01", amount: 5000, category: "Salary", type: "income" },
  { date: "2026-03-02", amount: 1200, category: "Food", type: "expense" },
  { date: "2026-03-03", amount: 800, category: "Transport", type: "expense" }
];