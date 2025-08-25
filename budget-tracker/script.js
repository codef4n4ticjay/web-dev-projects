// Get elements
const budgetInput = document.getElementById("budget");
const setBudgetBtn = document.getElementById("setBudget");
const expenseNameInput = document.getElementById("expenseName");
const expenseAmountInput = document.getElementById("expenseAmount");
const addExpenseBtn = document.getElementById("addExpense");
const resetBtn = document.getElementById("resetBudget");

const totalBudgetEl = document.getElementById("totalBudget");
const totalExpensesEl = document.getElementById("totalExpenses");
const remainingEl = document.getElementById("remaining");
const ctx = document.getElementById("expenseChart").getContext("2d");

// Data (load from localStorage or set defaults)
let budget = localStorage.getItem("budget") ? Number(localStorage.getItem("budget")) : 0;
let expenses = localStorage.getItem("expenses") ? JSON.parse(localStorage.getItem("expenses")) : [];

// Chart.js setup
let chart = new Chart(ctx, {
  type: "pie",
  data: {
    labels: expenses.length ? expenses.map(e => e.name) : ["Reamining"],
    datasets: [{
      data: expenses.length ? expenses.map(e => e.amount) : [budget],
      backgroundColor: expenses.length ? expenses.map(e => e.color || randomColor()) : ["#36A2EB"]
    }]
  }
});

function randomColor() {
  return `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`;
}

// Save & Update UI
function updateUI() {
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - totalExpenses;

  totalBudgetEl.textContent = budget.toFixed(2);
  totalExpensesEl.textContent = totalExpenses.toFixed(2);
  remainingEl.textContent = remaining.toFixed(2);

  if (expenses.length > 0) {
    // Show all expenses
    chart.data.labels = expenses.map(e => e.name);
    chart.data.datasets[0].data = expenses.map(e => e.amount);
    chart.data.datasets[0].backgroundColor = expenses.map(e => e.color || randomColor());
  } else {

  // No expenses → just show Remaining
    chart.data.labels = ["Remaining"];
    chart.data.datasets[0].data = [budget];
    chart.data.datasets[0].backgroundColor = ["#36A2EB"];
  }

  chart.update();
}
// Set Budget
setBudgetBtn.addEventListener("click", () => {
  budget = parseFloat(budgetInput.value) || 0;
  localStorage.setItem("budget", budget);
  budgetInput.value = "";
  updateUI();
});

// Add Expense
addExpenseBtn.addEventListener("click", () => {
  const name = expenseNameInput.value.trim();
  const amount = parseFloat(expenseAmountInput.value);

  if (name && !isNaN(amount) && amount > 0) {
    // Generate random color
    const color = `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`;

    expenses.push({ name, amount, color });
    localStorage.setItem("expenses", JSON.stringify(expenses));

    expenseNameInput.value = "";
    expenseAmountInput.value = "";
    updateUI();
  }
});

// Reset button
resetBtn.addEventListener("click", () => {
  budget = 0;
  expenses = [];
  localStorage.clear();
  updateUI();

  chart.data.labels = ["Reamining"];
  chart.data.datasets[0].data = [0];
  chart.data.datasets[0].backgroundColor =["#36A2EB"];
  chart.update();

  update();
});

// Initialize UI on load
updateUI();
