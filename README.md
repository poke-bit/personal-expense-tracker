# Personal Expense Tracker

A menu-driven Java console application for recording and reviewing personal finances, including income, expenses, and investment contributions.

**Author:** Karthik B.  
**Department:** Computer Science and Engineering – Cyber Security  
**Institution:** Geethanjali College of Engineering and Technology (UGC Autonomous)

## Features

- **Income Management:** Record salary, freelance income, bonuses, business income, interest, and other income sources.
- **Expense Management:** Track spending across food, travel, shopping, education, rent, bills, healthcare, entertainment, subscriptions, and other categories.
- **Investment Tracking:** Record contributions to PF, gold, mutual funds, stocks, fixed deposits, PPF, bonds, real estate, crypto, and other categories.
- **Financial Summary:** Calculates total income, total expenses, total investments, available balance (`income - expenses - investments`), and balance rate.
- **Category-wise Summary:** Groups and totals transactions by type and category.
- **Transaction History & Deletion:** Displays all saved records in a formatted table and supports deleting transactions by ID with confirmation.
- **Local Persistence:** Automatically saves and loads transaction records from `transactions.txt` using pipe-delimited (`|`) storage.
- **Input Validation:** Validates menu choices, positive finite numeric amounts, and `YYYY-MM-DD` dates.

## Requirements

- Java Development Kit (JDK) 8 or higher
- Standard Java libraries (`java.util`, `java.io`, `java.time`)

## How to Compile and Run

```bash
javac Main.java
java Main
```

## Project Structure

- `Main.java` – Complete console application containing the `Transaction` data structure, menu loop, summary calculations, input validation, and file I/O.
- `transactions.txt` – Local text file generated at runtime to persist transaction records.
