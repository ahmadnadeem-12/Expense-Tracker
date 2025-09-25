const budgetInput = document.getElementById("budget");
const setBudgetBtn = document.getElementById("setBudget");
const title = document.getElementById("title");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const savingInput = document.getElementById("saving");
const saveBtn = document.getElementById("saveBtn");
const list = document.getElementById("list");

const totalBudgetEl = document.getElementById("totalBudget");
const totalExpensesEl = document.getElementById("totalExpenses");
const totalSavingsEl = document.getElementById("totalSavings");
const remainingEl = document.getElementById("remaining");

let totalBudget = 0;
let totalExpenses = 0;
let totalSavings = 0;

setBudgetBtn.addEventListener("click", () => {
  totalBudget = Number(budgetInput.value);
  totalBudgetEl.innerText = totalBudget;
  updateRemaining();
  budgetInput.value = "";
});

addBtn.addEventListener("click", () => {
  const expenseTitle = title.value.trim();
  const expenseAmount = Number(amount.value);
  const expenseCategory = category.value.trim();

  if (expenseTitle === "" || expenseAmount <= 0 || expenseCategory === "") {
    alert("Please enter valid expense!");
    return;
  }

  // Add expense to list
  const li = document.createElement("li");
  li.innerHTML = `
    ${expenseTitle} (${expenseCategory}) - Rs ${expenseAmount}
    <button class="delete">X</button>
  `;
  list.appendChild(li);

  // Update totals
  totalExpenses += expenseAmount;
  totalExpensesEl.innerText = totalExpenses;
  updateRemaining();

  // Clear inputs
  title.value = "";
  amount.value = "";
  category.value = "";

  // Delete functionality
  li.querySelector(".delete").addEventListener("click", () => {
    li.remove();
    totalExpenses -= expenseAmount;
    totalExpensesEl.innerText = totalExpenses;
    updateRemaining();
  });
});

saveBtn.addEventListener("click", () => {
  const savingAmount = Number(savingInput.value);
  if (savingAmount <= 0) {
    alert("Please enter valid saving!");
    return;
  }

  totalSavings += savingAmount;
  totalSavingsEl.innerText = totalSavings;
  updateRemaining();
  savingInput.value = "";
});

function updateRemaining() {
  const remaining = totalBudget - (totalExpenses + totalSavings);
  remainingEl.innerText = remaining;
}
