// ======================================
// 1. SELECT HTML ELEMENTS
// ======================================

const expenseForm = document.querySelector(".expense-form");
const expenseName = document.querySelector('input[placeholder="Enter expense name"]');
const expenseAmount = document.querySelector('input[placeholder="Enter amount"]');
const expenseCategory = document.querySelector("select");
const expenseDate = document.querySelector('input[type="date"]');

const expenseTable = document.querySelector("tbody");

const totalIncomeElement = document.querySelector(".income h2");
const totalExpenseElement = document.querySelector(".expense h2");
const WeeklyExpenseElement = document.querySelector(".Weekly h2");
const balanceElement = document.querySelector(".balance h2");


// ======================================
// 2. INITIAL DATA
// ======================================

let totalIncome = 50000;

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let editingId = null;


// ======================================
// 3. FORM SUBMISSION
// ======================================

expenseForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;
    const date = expenseDate.value;

    if (!name || !amount || amount <= 0 || !category || !date) {
        alert("Please enter valid expense details.");
        return;
    }

    if (editingId !== null) {

        expenses = expenses.map(function (expense) {

            if (expense.id === editingId) {

                return {
                    ...expense,
                    name,
                    amount,
                    category,
                    date
                };

            }

            return expense;

        });

        editingId = null;

    } else {

        const newExpense = {
            id: Date.now(),
            name,
            amount,
            category,
            date
        };

        expenses.push(newExpense);

    }

    saveExpenses();

    displayExpenses();

    updateSummary();

    expenseForm.reset();

});


// ======================================
// 4. DISPLAY EXPENSES
// ======================================

function displayExpenses() {

    expenseTable.innerHTML = "";

    expenses.forEach(function (expense) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(expense.name)}</td>
            <td>${escapeHTML(expense.category)}</td>
            <td>${escapeHTML(expense.date)}</td>
            <td>₹${expense.amount.toLocaleString("en-IN")}</td>

            <td>
                <button class="edit-btn" data-id="${expense.id}">
                    Edit
                </button>

                <button class="delete-btn" data-id="${expense.id}">
                    Delete
                </button>
            </td>
        `;

        expenseTable.appendChild(row);

    });

}


// ======================================
// 5. DELETE EXPENSE
// ======================================

expenseTable.addEventListener("click", function (event) {

    const id = Number(event.target.dataset.id);

    if (event.target.classList.contains("delete-btn")) {

        const confirmation = confirm("Are you sure you want to delete this expense?");

        if (!confirmation) return;

        expenses = expenses.filter(function (expense) {
            return expense.id !== id;
        });

        saveExpenses();

        displayExpenses();

        updateSummary();

    }

});


// ======================================
// 6. EDIT EXPENSE
// ======================================

expenseTable.addEventListener("click", function (event) {

    if (event.target.classList.contains("edit-btn")) {

        const id = Number(event.target.dataset.id);

        const selectedExpense = expenses.find(function (expense) {
            return expense.id === id;
        });

        if (!selectedExpense) return;

        expenseName.value = selectedExpense.name;
        expenseAmount.value = selectedExpense.amount;
        expenseCategory.value = selectedExpense.category;
        expenseDate.value = selectedExpense.date;

        editingId = id;

        document.querySelector(".submit-btn").textContent = "Update Expense";

        expenseForm.scrollIntoView({
            behavior: "smooth"
        });

    }

});


// ======================================
// 7. UPDATE SUMMARY
// ======================================

function updateSummary() {

    const totalExpenses = expenses.reduce(function (total, expense) {

        return total + expense.amount;

    }, 0);

    const balance = totalIncome - totalExpenses;

    totalIncomeElement.textContent =
        `₹${totalIncome.toLocaleString("en-IN")}`;

    totalExpenseElement.textContent =
        `₹${totalExpenses.toLocaleString("en-IN")}`;

    balanceElement.textContent =
        `₹${balance.toLocaleString("en-IN")}`;

}


// ======================================
// 8. LOCAL STORAGE
// ======================================

function saveExpenses() {

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

}


// ======================================
// 9. BASIC HTML ESCAPING
// ======================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// ======================================
// 10. INITIALIZE APPLICATION
// ======================================

displayExpenses();

updateSummary();
