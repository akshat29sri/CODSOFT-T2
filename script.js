class BankAccount {
    constructor(initialBalance) {
        if (initialBalance < 0) {
            throw new Error("Initial balance cannot be negative.");
        }

        this.balance = initialBalance;
    }

    getBalance() {
        return this.balance;
    }

    deposit(amount) {
        if (amount <= 0) {
            return false;
        }

        this.balance += amount;
        return true;
    }

    withdraw(amount) {
        if (amount <= 0 || amount > this.balance) {
            return false;
        }

        this.balance -= amount;
        return true;
    }
}

class ATM {
    constructor(account) {
        this.account = account;
        this.balanceAmount = document.getElementById("balanceAmount");
        this.amountInput = document.getElementById("amountInput");
        this.message = document.getElementById("message");
        this.historyList = document.getElementById("historyList");
        this.transactions = [];

        document.getElementById("withdrawBtn").addEventListener("click", () => this.withdraw());
        document.getElementById("depositBtn").addEventListener("click", () => this.deposit());
        document.getElementById("checkBalanceBtn").addEventListener("click", () => this.checkBalance());
        document.getElementById("clearHistoryBtn").addEventListener("click", () => this.clearHistory());

        this.updateBalance();
    }

    withdraw() {
        const amount = this.readAmount();

        if (amount === null) {
            return;
        }

        if (this.account.withdraw(amount)) {
            this.updateBalance();
            this.showMessage(`Withdrawal successful. Please collect ${this.formatCurrency(amount)}.`, "success");
            this.addHistory(`Withdrawn ${this.formatCurrency(amount)}`);
            this.amountInput.value = "";
        } else {
            this.showMessage("Withdrawal failed. Insufficient balance.", "error");
        }
    }

    deposit() {
        const amount = this.readAmount();

        if (amount === null) {
            return;
        }

        if (this.account.deposit(amount)) {
            this.updateBalance();
            this.showMessage(`Deposit successful. ${this.formatCurrency(amount)} has been added.`, "success");
            this.addHistory(`Deposited ${this.formatCurrency(amount)}`);
            this.amountInput.value = "";
        } else {
            this.showMessage("Deposit failed. Please enter a valid amount.", "error");
        }
    }

    checkBalance() {
        this.updateBalance();
        this.showMessage(`Current balance is ${this.formatCurrency(this.account.getBalance())}.`, "success");
        this.addHistory("Checked account balance");
    }

    readAmount() {
        const amount = Number(this.amountInput.value);

        if (!this.amountInput.value || Number.isNaN(amount)) {
            this.showMessage("Invalid input. Please enter a numeric amount.", "error");
            return null;
        }

        if (amount <= 0) {
            this.showMessage("Amount must be greater than zero.", "error");
            return null;
        }

        return amount;
    }

    updateBalance() {
        this.balanceAmount.textContent = this.formatCurrency(this.account.getBalance());
    }

    showMessage(text, type) {
        this.message.textContent = text;
        this.message.className = `message ${type}`;
    }

    addHistory(text) {
        const timestamp = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

        this.transactions.unshift(`${timestamp} - ${text}`);
        this.renderHistory();
    }

    clearHistory() {
        this.transactions = [];
        this.renderHistory();
        this.showMessage("Transaction history cleared.", "success");
    }

    renderHistory() {
        this.historyList.innerHTML = "";

        if (this.transactions.length === 0) {
            const emptyItem = document.createElement("li");
            emptyItem.textContent = "No transactions yet.";
            this.historyList.appendChild(emptyItem);
            return;
        }

        this.transactions.forEach((transaction) => {
            const item = document.createElement("li");
            item.textContent = transaction;
            this.historyList.appendChild(item);
        });
    }

    formatCurrency(amount) {
        return `Rs. ${amount.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;
    }
}

const userAccount = new BankAccount(10000);
new ATM(userAccount);
