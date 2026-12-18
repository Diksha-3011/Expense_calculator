
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

document.getElementById("date").value = new Date().toISOString().split("T")[0];

document.getElementById("myform").addEventListener("submit", function(event) {

    event.preventDefault();

    let description = document.getElementById("description").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if (description == "" || amount <= 0 || category == "" || date == "") {

        alert("Please fill all details correctly.");

    }
    else {

        let transaction = {
            description: description,
            amount: amount,
            type: type,
            category: category,
            date: date
        };

        transactions.push(transaction);

        localStorage.setItem("transactions", JSON.stringify(transactions));

        updateSummary();
        displayTransactions();

        document.getElementById("myform").reset();

        document.getElementById("date").value = new Date().toISOString().split("T")[0];

    }

});


function updateSummary() {

    let income = 0;
    let expense = 0;

    for (let i = 0; i < transactions.length; i++) {

        if (transactions[i].type == "Income") {
            income = income + transactions[i].amount;
        }
        else {
            expense = expense + transactions[i].amount;
        }

    }

    let balance = income - expense;

    document.getElementById("totalIncome").innerHTML = "₹" + income;
    document.getElementById("totalExpense").innerHTML = "₹" + expense;
    document.getElementById("balance").innerHTML = "₹" + balance;

}


function displayTransactions() {

    let list = document.getElementById("transactionList");
    let filter = document.getElementById("filter").value;

    list.innerHTML = "";

    let count = 0;

    for (let i = 0; i < transactions.length; i++) {

        let t = transactions[i];

        if (filter == "All" || filter == t.type) {

            count++;

            let sign = "+";

            if (t.type == "Expense") {
                sign = "-";
            }

            list.innerHTML += `
                <div class="transaction">

                    <div>
                        <h3>${t.description}</h3>
                        <p>${t.category} | ${t.date}</p>
                    </div>

                    <div class="right">

                        <h3>${sign}₹${t.amount}</h3>

                        <button onclick="deleteTransaction(${i})">
                            Delete
                        </button>

                    </div>

                </div>
            `;

        }

    }

    if (count == 0) {
        list.innerHTML = "No transactions found.";
    }

}


function deleteTransaction(index) {

    transactions.splice(index, 1);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateSummary();
    displayTransactions();

}


updateSummary();
displayTransactions();
