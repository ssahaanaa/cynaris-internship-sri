
const expenseForm = document.querySelector("#expenseForm");
const nameInput = document.querySelector("#name");
const amountInput = document.querySelector("#amount");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const expensesContainer = document.querySelector("#expenses");
const totalDisplay = document.querySelector("#total");
const countDisplay = document.querySelector("#count");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function displayExpenses() {
    expensesContainer.innerHTML = "";

    if (expenses.length === 0) {
        expensesContainer.innerHTML = '<p class="empty">No expenses added yet.</p>';
    }

    expenses.forEach(function(expense) {
        const item = document.createElement("div");
        item.classList.add("expense-item");

        const details = document.createElement("div");
        details.classList.add("expense-details");

        const title = document.createElement("h3");
        title.textContent = expense.name;

        const info = document.createElement("p");
        info.textContent = expense.category + " | " + expense.date;

        details.appendChild(title);
        details.appendChild(info);

        const right = document.createElement("div");
        right.classList.add("expense-right");

        const amount = document.createElement("span");
        amount.classList.add("expense-amount");
        amount.textContent = "₹" + expense.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.classList.add("delete-btn");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = expense.id;

        right.appendChild(amount);
        right.appendChild(deleteButton);

        item.appendChild(details);
        item.appendChild(right);

        expensesContainer.appendChild(item);
    });

    const total = expenses.reduce(function(sum, expense) {
        return sum + expense.amount;
    }, 0);

    totalDisplay.textContent = "₹" + total.toFixed(2);
    countDisplay.textContent = expenses.length;
}

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!name || !Number.isFinite(amount) || amount <= 0 || !category || !date) {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        name: name,
        amount: amount,
        category: category,
        date: date
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();

    expenseForm.reset();
});

expensesContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete-btn")) {
        const id = event.target.dataset.id;

        expenses = expenses.filter(function(expense) {
            return expense.id !== id;
        });

        saveExpenses();
        displayExpenses();
    }
});

displayExpenses();
