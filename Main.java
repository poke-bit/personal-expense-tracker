import java.util.*;
import java.io.*;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;

public class Main {
    static Scanner sc = new Scanner(System.in);
    static ArrayList<Transaction> transactions = new ArrayList<>();
    static final String FILE_NAME = "transactions.txt";
    static int nextId = 1;

    static class Transaction {
        int id;
        String date, type, category, description;
        double amount;

        Transaction(int id, String date, String type, String category,
                double amount, String description) {
            this.id = id;
            this.date = date;
            this.type = type;
            this.category = category;
            this.amount = amount;
            this.description = description;
        }
    }

    public static void main(String[] args) {
        loadTransactions();
        while (true) {
            System.out.println("\n===== PERSONAL EXPENSE TRACKER =====");
            System.out.println("1. Add Income");
            System.out.println("2. Add Expense");
            System.out.println("3. Add Investment");
            System.out.println("4. View All Transactions");
            System.out.println("5. Financial Summary");
            System.out.println("6. Category-wise Summary");
            System.out.println("7. Delete Transaction");
            System.out.println("8. Exit");
            System.out.print("Enter your choice: ");

            int choice = readInt();
            switch (choice) {
                case 1: addTransaction("INCOME"); break;
                case 2: addTransaction("EXPENSE"); break;
                case 3: addTransaction("INVESTMENT"); break;
                case 4: viewTransactions(); break;
                case 5: showSummary(); break;
                case 6: categorySummary(); break;
                case 7: deleteTransaction(); break;
                case 8:
                    saveTransactions();
                    System.out.println("Transactions saved. Goodbye!");
                    return;
                default:
                    System.out.println("Invalid choice. Try again.");
            }
        }
    }

    static void addTransaction(String type) {
        System.out.println("\n--- ADD " + type + " ---");
        String[] categories;

        if (type.equals("INCOME")) {
            categories = new String[]{"Salary", "Freelance", "Bonus",
                "Business Income", "Interest", "Other"};
        } else if (type.equals("EXPENSE")) {
            categories = new String[]{"Food", "Travel", "Shopping",
                "Education", "Rent", "Bills", "Healthcare",
                "Entertainment", "Subscriptions", "Other"};
        } else {
            categories = new String[]{"PF", "Gold", "Mutual Funds",
                "Stocks", "Fixed Deposit", "PPF", "Bonds",
                "Real Estate", "Crypto", "Other"};
        }

        for (int i = 0; i < categories.length; i++)
            System.out.println((i + 1) + ". " + categories[i]);

        System.out.print("Choose category number: ");
        int c = readInt();
        if (c < 1 || c > categories.length) {
            System.out.println("Invalid category.");
            return;
        }

        String category = categories[c - 1];
        System.out.print("Enter amount (Rs.): ");
        double amount = readDouble();
        if (amount <= 0) {
            System.out.println("Amount must be greater than zero.");
            return;
        }

        System.out.print("Enter date (YYYY-MM-DD), or Enter for today: ");
        String date = sc.nextLine().trim();
        if (date.isEmpty()) date = LocalDate.now().toString();
        else {
            try { date = LocalDate.parse(date).toString(); }
            catch (DateTimeParseException e) {
                System.out.println("Invalid date format.");
                return;
            }
        }

        System.out.print("Enter description: ");
        String description = sc.nextLine().trim();
        Transaction t = new Transaction(nextId++, date, type, category,
                                        amount, description);
        transactions.add(t);
        saveTransactions();
        System.out.println("Transaction added. ID: " + t.id);
    }

    static void viewTransactions() {
        System.out.println("\n--- TRANSACTION HISTORY ---");
        if (transactions.isEmpty()) {
            System.out.println("No transactions found.");
            return;
        }
        System.out.printf("%-5s %-12s %-12s %-18s %12s %s%n",
            "ID", "Date", "Type", "Category", "Amount (Rs.)", "Description");
        for (Transaction t : transactions) {
            System.out.printf("%-5d %-12s %-12s %-18s %12.2f %s%n",
                t.id, t.date, t.type, t.category, t.amount, t.description);
        }
    }

    static void showSummary() {
        double income = 0, expenses = 0, investments = 0;
        for (Transaction t : transactions) {
            if (t.type.equals("INCOME")) income += t.amount;
            else if (t.type.equals("EXPENSE")) expenses += t.amount;
            else if (t.type.equals("INVESTMENT")) investments += t.amount;
        }
        double balance = income - expenses - investments;
        System.out.println("\n======= FINANCIAL SUMMARY =======");
        System.out.printf("Total Income      : Rs. %.2f%n", income);
        System.out.printf("Total Expenses    : Rs. %.2f%n", expenses);
        System.out.printf("Total Investments : Rs. %.2f%n", investments);
        System.out.printf("Available Balance : Rs. %.2f%n", balance);
        if (income > 0)
            System.out.printf("Balance Rate      : %.2f%%%n",
                (balance / income) * 100);
    }

    static void categorySummary() {
        Map<String, Double> totals = new TreeMap<>();
        for (Transaction t : transactions) {
            String key = t.type + " - " + t.category;
            totals.put(key, totals.getOrDefault(key, 0.0) + t.amount);
        }
        System.out.println("\n--- CATEGORY-WISE SUMMARY ---");
        for (Map.Entry<String, Double> e : totals.entrySet())
            System.out.printf("%-30s Rs. %.2f%n",
                e.getKey(), e.getValue());
    }

    static void deleteTransaction() {
        if (transactions.isEmpty()) {
            System.out.println("No transactions to delete.");
            return;
        }
        viewTransactions();
        System.out.print("Enter transaction ID to delete: ");
        int id = readInt();
        Transaction found = null;
        for (Transaction t : transactions)
            if (t.id == id) { found = t; break; }

        if (found == null) {
            System.out.println("Transaction ID not found.");
            return;
        }
        System.out.print("Confirm deletion? (yes/no): ");
        if (sc.nextLine().trim().equalsIgnoreCase("yes")) {
            transactions.remove(found);
            saveTransactions();
            System.out.println("Transaction deleted.");
        } else System.out.println("Deletion cancelled.");
    }

    static void saveTransactions() {
        try (PrintWriter writer = new PrintWriter(new FileWriter(FILE_NAME))) {
            for (Transaction t : transactions) {
                writer.println(t.id + "|" + t.date + "|" + t.type + "|" +
                    t.category + "|" + t.amount + "|" +
                    t.description.replace("|", "/"));
            }
        } catch (IOException e) {
            System.out.println("Could not save transactions: " + e.getMessage());
        }
    }

    static void loadTransactions() {
        File file = new File(FILE_NAME);
        if (!file.exists()) return;
        try (BufferedReader reader = new BufferedReader(new FileReader(file))) {
            String line;
            int maxId = 0;
            while ((line = reader.readLine()) != null) {
                String[] d = line.split("\\|", 6);
                if (d.length != 6) continue;
                try {
                    Transaction t = new Transaction(Integer.parseInt(d[0]),
                        d[1], d[2], d[3], Double.parseDouble(d[4]), d[5]);
                    transactions.add(t);
                    maxId = Math.max(maxId, t.id);
                } catch (NumberFormatException e) {
                    System.out.println("Skipping invalid saved transaction.");
                }
            }
            nextId = maxId + 1;
        } catch (IOException e) {
            System.out.println("Could not load saved transactions.");
        }
    }

    static int readInt() {
        while (true) {
            try { return Integer.parseInt(sc.nextLine().trim()); }
            catch (NumberFormatException e) {
                System.out.print("Enter a valid whole number: ");
            }
        }
    }

    static double readDouble() {
        while (true) {
            try {
                double value = Double.parseDouble(sc.nextLine().trim());
                if (Double.isFinite(value)) return value;
                System.out.print("Enter a finite amount: ");
            } catch (NumberFormatException e) {
                System.out.print("Enter a valid amount: ");
            }
        }
    }
}
