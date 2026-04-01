let role = "viewer";

const tableBody = document.getElementById("tableBody");
const formContainer = document.getElementById("formContainer");

document.getElementById("role").addEventListener("change", (e) => {
  role = e.target.value;
  formContainer.style.display = role === "admin" ? "block" : "none";
});

function renderTable(data) {
  tableBody.innerHTML = "";

  if (data.length === 0) {
    tableBody.innerHTML = "<tr><td colspan='4'>No data</td></tr>";
    return;
  }

  data.forEach(t => {
    tableBody.innerHTML += `
      <tr>
        <td>${t.date}</td>
        <td>${t.amount}</td>
        <td>${t.category}</td>
        <td>${t.type}</td>
      </tr>
    `;
  });
}

function calculateSummary() {
  let income = 0, expense = 0;

  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  document.getElementById("income").innerText = "Income: ₹" + income;
  document.getElementById("expense").innerText = "Expense: ₹" + expense;
  document.getElementById("balance").innerText = "Balance: ₹" + (income - expense);
}

function addTransaction() {
  const date = document.getElementById("date").value;
  const amount = +document.getElementById("amount").value;
  const category = document.getElementById("category").value;
  const type = document.getElementById("type").value;

  if (!date || !amount || !category) return alert("Fill all fields");

  transactions.push({ date, amount, category, type });

  localStorage.setItem("data", JSON.stringify(transactions));

  renderAll();
}

document.getElementById("search").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(value)
  );
  renderTable(filtered);
});

function showInsights() {
  let max = 0;
  let category = "";

  const map = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      map[t.category] = (map[t.category] || 0) + t.amount;
    }
  });

  for (let key in map) {
    if (map[key] > max) {
      max = map[key];
      category = key;
    }
  }

  document.getElementById("insights").innerText =
    "Highest spending category: " + category;
}

let lineChart, pieChart;

function renderCharts() {
  const ctx1 = document.getElementById("lineChart");
  const ctx2 = document.getElementById("pieChart");

  const labels = transactions.map(t => t.date);
  const amounts = transactions.map(t => t.amount);

  if (lineChart) lineChart.destroy();
  if (pieChart) pieChart.destroy();

  lineChart = new Chart(ctx1, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Transactions",
        data: amounts
      }]
    }
  });

  const categoryMap = {};
  transactions.forEach(t => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  pieChart = new Chart(ctx2, {
    type: "pie",
    data: {
      labels: Object.keys(categoryMap),
      datasets: [{
        data: Object.values(categoryMap)
      }]
    }
  });
}

function renderAll() {
  renderTable(transactions);
  calculateSummary();
  renderCharts();
  showInsights();
}

formContainer.style.display = "none";

renderAll();