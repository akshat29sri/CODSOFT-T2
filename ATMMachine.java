import java.util.InputMismatchException;
import java.util.Scanner;

class BankAccount {
    private double balance;

    public BankAccount(double initialBalance) {
        if (initialBalance < 0) {
            throw new IllegalArgumentException("Initial balance cannot be negative.");
        }

        balance = initialBalance;
    }

    public double getBalance() {
        return balance;
    }

    public boolean deposit(double amount) {
        if (amount <= 0) {
            return false;
        }

        balance += amount;
        return true;
    }

    public boolean withdraw(double amount) {
        if (amount <= 0 || amount > balance) {
            return false;
        }

        balance -= amount;
        return true;
    }
}

class ATM {
    private final BankAccount account;
    private final Scanner scanner;

    public ATM(BankAccount account) {
        this.account = account;
        scanner = new Scanner(System.in);
    }

    public void start() {
        int choice;

        do {
            showMenu();
            choice = readMenuChoice();

            switch (choice) {
                case 1:
                    withdraw();
                    break;
                case 2:
                    deposit();
                    break;
                case 3:
                    checkBalance();
                    break;
                case 4:
                    System.out.println("Thank you for using the ATM. Goodbye!");
                    break;
                default:
                    System.out.println("Invalid option. Please choose between 1 and 4.");
            }
        } while (choice != 4);

        scanner.close();
    }

    private void showMenu() {
        System.out.println("\n===== ATM Menu =====");
        System.out.println("1. Withdraw");
        System.out.println("2. Deposit");
        System.out.println("3. Check Balance");
        System.out.println("4. Exit");
        System.out.print("Choose an option: ");
    }

    private int readMenuChoice() {
        try {
            int choice = scanner.nextInt();
            scanner.nextLine();
            return choice;
        } catch (InputMismatchException error) {
            scanner.nextLine();
            return -1;
        }
    }

    public void withdraw() {
        double amount = readAmount("Enter withdrawal amount: ");

        if (amount <= 0) {
            System.out.println("Withdrawal amount must be greater than zero.");
            return;
        }

        if (account.withdraw(amount)) {
            System.out.printf("Withdrawal successful. Please collect Rs. %.2f%n", amount);
            checkBalance();
        } else {
            System.out.println("Withdrawal failed. Insufficient balance.");
        }
    }

    public void deposit() {
        double amount = readAmount("Enter deposit amount: ");

        if (amount <= 0) {
            System.out.println("Deposit amount must be greater than zero.");
            return;
        }

        if (account.deposit(amount)) {
            System.out.printf("Deposit successful. Rs. %.2f has been added.%n", amount);
            checkBalance();
        } else {
            System.out.println("Deposit failed. Please enter a valid amount.");
        }
    }

    public void checkBalance() {
        System.out.printf("Current balance: Rs. %.2f%n", account.getBalance());
    }

    private double readAmount(String prompt) {
        System.out.print(prompt);

        try {
            double amount = scanner.nextDouble();
            scanner.nextLine();
            return amount;
        } catch (InputMismatchException error) {
            scanner.nextLine();
            System.out.println("Invalid input. Please enter a numeric amount.");
            return -1;
        }
    }
}

public class ATMMachine {
    public static void main(String[] args) {
        BankAccount userAccount = new BankAccount(10000.00);
        ATM atm = new ATM(userAccount);

        atm.start();
    }
}
