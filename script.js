// Get HTML elements
const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");
const errorMessage = document.getElementById("errorMessage");

// Store transactions
let transactions = [];

// Add transaction
transactionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    // Form validation
    if (!description || !amount || amount <= 0 ||
        !type || !category || !date) {

        errorMessage.textContent =
            "Please enter all details correctly.";

        return;
    }

    errorMessage.textContent = "";

    // Create transaction object
    const transaction = {
        id: Date.now(),
        description,
        amount,
        type,
        category,
        date
    };

    transactions.push(transaction);

    // Update website
    displayTransactions();
    updateSummary();

    // Clear form
    transactionForm.reset();

});

// Display transactions
const displayTransactions = () => {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {

        transactionList.innerHTML =
            "<p>No transactions yet. Add your first transaction!</p>";

        return;
    }

    transactions.forEach((transaction) => {

        const item = document.createElement("div");

        item.className = `transaction-item ${
            transaction.type === "income"
            ? "income-item"
            : "expense-item"
        }`;

        item.innerHTML = `
            <div>
                <h3>${transaction.description}</h3>
                <p>${transaction.category} | ${transaction.date}</p>
            </div>

            <div>
                <span class="${
                    transaction.type === "income"
                    ? "income-text"
                    : "expense-text"
                }">
                    ${transaction.type === "income" ? "+" : "-"}
                    ₹${transaction.amount.toFixed(2)}
                </span>

                <button class="delete-btn"
                    data-id="${transaction.id}">
                    Delete
                </button>
            </div>
        `;

        transactionList.appendChild(item);

    });

};

// Delete transaction
transactionList.addEventListener("click", (event) => {

    if (event.target.classList.contains("delete-btn")) {

        const id = Number(event.target.dataset.id);

        transactions = transactions.filter(
            (transaction) => transaction.id !== id
        );

        displayTransactions();
        updateSummary();

    }

});

// Calculate summary
const updateSummary = () => {

    const income = transactions
        .filter((transaction) => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const expense = transactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const remainingBalance = income - expense;

    totalIncome.textContent = `₹${income.toFixed(2)}`;

    totalExpense.textContent = `₹${expense.toFixed(2)}`;

    balance.textContent = `₹${remainingBalance.toFixed(2)}`;

};

// Initial display
displayTransactions();
updateSummary();