//a. Connect JS to HTML elements
const expenseList = document.getElementById("expense-list");
const allowanceInput = document.getElementById("allowance");
const budgetForm = document.getElementById("budget-form");
const remainingBalanceDisplay = document.getElementById("remaining-balance");
const expenseForm = document.getElementById("expense-form");
const categoryInput = document.getElementById("categories");
const expenseNameInput = document.getElementById("expense-name");
const expenseAmountInput = document.getElementById("expense-amount");
const budgetWarning = document.getElementById("budget-warning");

//b. App variables

  let currency = "FCFA";
  let allowance = 0;
  let totalExpenses = 0;
  let remainingBalance = 0;
  let expenses = [];

  //c. App functions
function saveData(){
  localStorage.setItem("expenses", JSON.stringify(expenses));
  localStorage.setItem("allowance", allowance);
}
 function loadData(){
  const savedExpenses = localStorage.getItem("expenses");
  const savedAllowance = localStorage.getItem("allowance");
  
  if (savedExpenses !== null) {
    expenses = JSON.parse(savedExpenses);
  }

  totalExpenses = expenses.reduce(function(total,expense) {
    return total + expense.amount;
  },0); 


  if (savedAllowance !== null) {
    allowance = Number(savedAllowance);
  }
 }

 function renderExpenses() {
  expenseList.innerHTML = "";
  expenses.forEach(function(expense) {

    const newRow = document.createElement("tr");
    expenseList.appendChild(newRow);
    
    const categoryCell = document.createElement("td");
    categoryCell.textContent = expense.category;
    newRow.appendChild(categoryCell);

    const nameCell = document.createElement("td");
     nameCell.textContent = expense.name;
     newRow.appendChild(nameCell);

    const amountCell = document.createElement("td");
     amountCell.textContent = expense.amount;
     newRow.appendChild(amountCell);

    const dateCell = document.createElement("td");
     dateCell.textContent = expense.date;
     newRow.appendChild(dateCell);

    const actionCell = document.createElement("td");
      newRow.appendChild(actionCell);

    const  deleteButton = document.createElement("button");
       deleteButton.type = "button";
       deleteButton.textContent = "Delete";
       actionCell.appendChild(deleteButton);
  deleteButton.addEventListener("click", function(){
    const expenseIndex = expenses.findIndex(function(item) {
      return item.id ===expense.id;
    });
     
    if (expenseIndex !== -1) {
      expenses.splice(expenseIndex, 1);
      totalExpenses -= expense.amount;
      calculateBalance();
      saveData();
      renderExpenses();
    }
  })     

  });
 }



  function calculateBalance(){
    remainingBalance = allowance - totalExpenses;
    remainingBalanceDisplay.textContent = remainingBalance+" "+currency;

    if (remainingBalance < 0) {
      budgetWarning.textContent = "Warning: You have exceeded your budget by " + Math.abs(remainingBalance) + " " + currency + ".";
    } else {
      budgetWarning.textContent = "";
    }
   
  }

 budgetForm.addEventListener("submit", function(event) {
    event.preventDefault();
   if (allowanceInput.value === "" || Number(allowanceInput.value)<=0) {
    alert("Please enter a valid allowance");
    return;
   } 
 allowance = Number(allowanceInput.value);
 calculateBalance();
 saveData();
});

 expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (allowance <= 0) {
      alert("Please set your allowance before adding expenses");
      return;
    }

    const category = categoryInput.value;

    const expenseName = expenseNameInput.value;
    
    const expenseAmount = Number(expenseAmountInput.value);
    if (category === "") {
      alert("Please select an expense category");
      return;
    }

  if (expenseAmount <= 0) {
    alert("please enter an expense amount greater than zero");
    return;
  } 

     const expenseId = crypto.randomUUID();
     expenses.push({
      id: expenseId,
      category: category,
      name: expenseName,
      amount: expenseAmount,
      date: new Date().toLocaleString()
     });

     totalExpenses += expenseAmount;
     calculateBalance();
     saveData();
     renderExpenses();

     expenseForm.reset();
    })

 loadData();
 renderExpenses();

 allowanceInput.value = allowance;
 calculateBalance();