//a. Connect JS to HTML elements
const expenseList = document.getElementById("expense-list");
const allowanceInput = document.getElementById("allowance");
const saveBudgetButton = document.getElementById("save-budget");
const budgetForm = document.getElementById("budget-form");
const remainingBalanceDisplay = document.getElementById("remaining-balance");
const expenseForm = document.getElementById("expense-form");
const categoryInput = document.getElementById("categories");
const expenseNameInput = document.getElementById("expense-name");
const expenseAmountInput = document.getElementById("expense-amount");

//b. App variables
const projectName = "Student Budget Planner";
  let currency = "FCFA";
  let allowance = 0;
  let totalExpenses = 0;
  let remainingBalance = 0;

  //c. App function
  function calculateBalance(){
    remainingBalance = allowance - totalExpenses;
    remainingBalanceDisplay.textContent = remainingBalance+" "+currency;
   
  }
budgetForm.addEventListener("submit", function(event) {
    event.preventDefault();
allowance = Number(allowanceInput.value);
calculateBalance();
});

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const category = categoryInput.value;
    const expenseName = expenseNameInput.value;
    const expenseAmount = Number(expenseAmountInput.value);
    const newRow = document,createElement("tr");
})

