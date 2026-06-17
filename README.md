# ATM Interface

CODSOFT Task 2 project for simulating an ATM machine.

## Features

- Bank account class stores and updates the account balance.
- ATM class handles withdraw, deposit, and balance check operations.
- Browser frontend includes balance display, transaction controls, validation messages, and transaction history.
- Java console version supports the same ATM operations.
- Validates invalid inputs, negative amounts, and insufficient balance.

## Run the Frontend

Open this file in a browser:

```text
TASK 2/index.html
```

Or run a local server from the `TASK 2` folder:

```bash
python -m http.server 8002
```

Then open:

```text
http://localhost:8002
```

## Run the Java Program

Compile:

```bash
javac --release 8 ATMMachine.java
```

Run:

```bash
java ATMMachine
```
