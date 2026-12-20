const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Personal Expense Tracker — Web Prototype</title>
  <style>
    :root {
      --bg: #0b1120;
      --surface: #111827;
      --surface-2: #1f2937;
      --border: #334155;
      --text: #f8fafc;
      --muted: #94a3b8;
      --income: #10b981;
      --expense: #f43f5e;
      --invest: #38bdf8;
      --accent: #6366f1;
      --accent-hover: #4f46e5;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
      min-height: 100vh;
    }
    .container { max-width: 1120px; margin: 0 auto; padding: 24px 16px 48px; }
    header {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
      gap: 16px; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid var(--border);
    }
    h1 { font-size: 1.5rem; font-weight: 700; letter-spacing: -0.02em; }
    .subtitle { color: var(--muted); font-size: 0.875rem; margin-top: 2px; }
    .header-actions { display: flex; flex-wrap: wrap; gap: 8px; }
    button {
      cursor: pointer; border: 1px solid var(--border); background: var(--surface-2);
      color: var(--text); padding: 8px 14px; border-radius: 8px; font-size: 0.875rem;
      font-weight: 500; transition: background 0.15s, border-color 0.15s;
    }
    button:hover { background: #2b3648; border-color: #475569; }
    button.primary { background: var(--accent); border-color: var(--accent); }
    button.primary:hover { background: var(--accent-hover); }
    button.danger { color: #fda4af; border-color: rgba(244, 63, 94, 0.35); }
    button.danger:hover { background: rgba(244, 63, 94, 0.15); }

    .summary-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 14px; margin-bottom: 24px;
    }
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 12px; padding: 18px;
    }
    .stat-label { font-size: 0.8rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }
    .stat-value { font-size: 1.6rem; font-weight: 700; margin-top: 6px; font-variant-numeric: tabular-nums; }
    .stat-sub { font-size: 0.8rem; color: var(--muted); margin-top: 4px; }
    .c-income { color: var(--income); }
    .c-expense { color: var(--expense); }
    .c-invest { color: var(--invest); }

    .main-grid { display: grid; grid-template-columns: 340px 1fr; gap: 20px; align-items: start; }
    @media (max-width: 860px) { .main-grid { grid-template-columns: 1fr; } }

    .card h2 { font-size: 1.05rem; font-weight: 600; margin-bottom: 14px; }
    .field { margin-bottom: 12px; }
    label { display: block; font-size: 0.8rem; color: var(--muted); margin-bottom: 5px; }
    input, select {
      width: 100%; padding: 9px 11px; border-radius: 8px;
      border: 1px solid var(--border); background: var(--bg); color: var(--text);
      font-size: 0.9rem;
    }
    input:focus, select:focus { outline: 2px solid var(--accent); border-color: transparent; }

    .type-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 14px; }
    .type-tab {
      text-align: center; padding: 8px 4px; border-radius: 8px;
      border: 1px solid var(--border); background: var(--bg); font-size: 0.8rem; font-weight: 600;
    }
    .type-tab.active[data-type="INCOME"] { border-color: var(--income); color: var(--income); background: rgba(16,185,129,0.1); }
    .type-tab.active[data-type="EXPENSE"] { border-color: var(--expense); color: var(--expense); background: rgba(244,63,94,0.1); }
    .type-tab.active[data-type="INVESTMENT"] { border-color: var(--invest); color: var(--invest); background: rgba(56,189,248,0.1); }

    .error-msg { color: #fda4af; font-size: 0.8rem; margin-bottom: 10px; min-height: 18px; }

    .toolbar {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
      gap: 10px; margin-bottom: 12px;
    }
    .toolbar input { max-width: 240px; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); font-weight: 600; font-size: 0.78rem; text-transform: uppercase; }
    td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
    .badge {
      display: inline-block; padding: 2px 8px; border-radius: 999px;
      font-size: 0.72rem; font-weight: 600;
    }
    .badge-INCOME { background: rgba(16,185,129,0.15); color: var(--income); }
    .badge-EXPENSE { background: rgba(244,63,94,0.15); color: var(--expense); }
    .badge-INVESTMENT { background: rgba(56,189,248,0.15); color: var(--invest); }

    .cat-list { display: flex; flex-direction: column; gap: 10px; margin-top: 8px; }
    .cat-row { display: flex; flex-direction: column; gap: 4px; }
    .cat-meta { display: flex; justify-content: space-between; font-size: 0.85rem; }
    .bar-bg { height: 6px; background: var(--bg); border-radius: 999px; overflow: hidden; }
    .bar-fill { height: 100%; border-radius: 999px; }
    .empty { color: var(--muted); font-size: 0.875rem; padding: 16px 0; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div>
        <h1>Personal Expense Tracker</h1>
        <p class="subtitle">Web Prototype for Java PBL · Karthik B. (CSE – Cyber Security, GCET)</p>
      </div>
      <div class="header-actions">
        <button id="btnSample">Load Sample Data</button>
        <button id="btnExport">Export transactions.txt</button>
        <button id="btnClear" class="danger">Clear All</button>
      </div>
    </header>

    <section class="summary-grid">
      <div class="card">
        <div class="stat-label">Total Income</div>
        <div class="stat-value c-income" id="sumIncome">Rs. 0.00</div>
      </div>
      <div class="card">
        <div class="stat-label">Total Expenses</div>
        <div class="stat-value c-expense" id="sumExpense">Rs. 0.00</div>
      </div>
      <div class="card">
        <div class="stat-label">Total Investments</div>
        <div class="stat-value c-invest" id="sumInvest">Rs. 0.00</div>
      </div>
      <div class="card">
        <div class="stat-label">Available Balance</div>
        <div class="stat-value" id="sumBalance">Rs. 0.00</div>
        <div class="stat-sub" id="sumRate">Balance Rate: —</div>
      </div>
    </section>

    <div class="main-grid">
      <div style="display: flex; flex-direction: column; gap: 20px;">
        <section class="card">
          <h2>Add Transaction</h2>
          <div class="type-tabs">
            <button type="button" class="type-tab active" data-type="INCOME">INCOME</button>
            <button type="button" class="type-tab" data-type="EXPENSE">EXPENSE</button>
            <button type="button" class="type-tab" data-type="INVESTMENT">INVESTMENT</button>
          </div>
          <form id="txForm">
            <div class="field">
              <label for="category">Category</label>
              <select id="category"></select>
            </div>
            <div class="field">
              <label for="amount">Amount (Rs.)</label>
              <input id="amount" type="number" step="0.01" min="0.01" placeholder="e.g. 5000" required />
            </div>
            <div class="field">
              <label for="date">Date</label>
              <input id="date" type="date" required />
            </div>
            <div class="field">
              <label for="description">Description</label>
              <input id="description" type="text" placeholder="e.g. Monthly salary" maxlength="120" />
            </div>
            <div class="error-msg" id="formError"></div>
            <button type="submit" class="primary" style="width: 100%;">Add Transaction</button>
          </form>
        </section>

        <section class="card">
          <h2>Category-wise Summary</h2>
          <div id="catSummary" class="cat-list"></div>
        </section>
      </div>

      <section class="card">
        <div class="toolbar">
          <h2 style="margin-bottom: 0;">Transaction History</h2>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <select id="filterType" style="width: auto;">
              <option value="ALL">All Types</option>
              <option value="INCOME">Income</option>
              <option value="EXPENSE">Expense</option>
              <option value="INVESTMENT">Investment</option>
            </select>
            <input id="searchBox" type="search" placeholder="Search category or description..." />
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Type</th>
                <th>Category</th>
                <th class="num">Amount (Rs.)</th>
                <th>Description</th>
                <th></th>
              </tr>
            </thead>
            <tbody id="txBody"></tbody>
          </table>
          <div id="emptyState" class="empty" style="display: none;">No transactions found. Add one or load sample data.</div>
        </div>
      </section>
    </div>
  </div>

  <script>
    const CATEGORIES = {
      INCOME: ["Salary", "Freelance", "Bonus", "Business Income", "Interest", "Other"],
      EXPENSE: ["Food", "Travel", "Shopping", "Education", "Rent", "Bills", "Healthcare", "Entertainment", "Subscriptions", "Other"],
      INVESTMENT: ["PF", "Gold", "Mutual Funds", "Stocks", "Fixed Deposit", "PPF", "Bonds", "Real Estate", "Crypto", "Other"]
    };

    const STORAGE_KEY = "pet_transactions_v1";
    let currentType = "INCOME";
    let transactions = load();

    const categoryEl = document.getElementById("category");
    const dateEl = document.getElementById("date");
    const amountEl = document.getElementById("amount");
    const descEl = document.getElementById("description");
    const errorEl = document.getElementById("formError");
    const filterTypeEl = document.getElementById("filterType");
    const searchEl = document.getElementById("searchBox");

    dateEl.value = new Date().toISOString().slice(0, 10);

    function load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch { return []; }
    }

    function save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    }

    function nextId() {
      return transactions.reduce((m, t) => Math.max(m, t.id), 0) + 1;
    }

    function renderCategories() {
      categoryEl.innerHTML = CATEGORIES[currentType]
        .map(c => '<option value="' + c + '">' + c + '</option>')
        .join("");
    }

    function fmt(n) {
      return "Rs. " + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function render() {
      let income = 0, expenses = 0, investments = 0;
      const catTotals = {};

      for (const t of transactions) {
        if (t.type === "INCOME") income += t.amount;
        else if (t.type === "EXPENSE") expenses += t.amount;
        else if (t.type === "INVESTMENT") investments += t.amount;

        const key = t.type + " - " + t.category;
        catTotals[key] = (catTotals[key] || 0) + t.amount;
      }

      const balance = income - expenses - investments;
      document.getElementById("sumIncome").textContent = fmt(income);
      document.getElementById("sumExpense").textContent = fmt(expenses);
      document.getElementById("sumInvest").textContent = fmt(investments);
      const balEl = document.getElementById("sumBalance");
      balEl.textContent = fmt(balance);
      balEl.style.color = balance >= 0 ? "var(--text)" : "var(--expense)";
      document.getElementById("sumRate").textContent =
        income > 0 ? "Balance Rate: " + ((balance / income) * 100).toFixed(2) + "%" : "Balance Rate: —";

      // Category summary
      const catEl = document.getElementById("catSummary");
      const entries = Object.entries(catTotals).sort((a, b) => a[0].localeCompare(b[0]));
      if (entries.length === 0) {
        catEl.innerHTML = '<div class="empty">No category data yet.</div>';
      } else {
        const maxVal = Math.max(...entries.map(e => e[1]));
        catEl.innerHTML = entries.map(([key, val]) => {
          const color = key.startsWith("INCOME") ? "var(--income)" : key.startsWith("EXPENSE") ? "var(--expense)" : "var(--invest)";
          const pct = maxVal > 0 ? (val / maxVal) * 100 : 0;
          return '<div class="cat-row">' +
            '<div class="cat-meta"><span>' + escapeHtml(key) + '</span><span>' + fmt(val) + '</span></div>' +
            '<div class="bar-bg"><div class="bar-fill" style="width:' + pct + '%;background:' + color + '"></div></div>' +
          '</div>';
        }).join("");
      }

      // History table
      const fType = filterTypeEl.value;
      const q = searchEl.value.trim().toLowerCase();
      const filtered = transactions.filter(t => {
        if (fType !== "ALL" && t.type !== fType) return false;
        if (q && !(t.category.toLowerCase().includes(q) || t.description.toLowerCase().includes(q))) return false;
        return true;
      });

      const tbody = document.getElementById("txBody");
      const emptyEl = document.getElementById("emptyState");
      if (filtered.length === 0) {
        tbody.innerHTML = "";
        emptyEl.style.display = "block";
      } else {
        emptyEl.style.display = "none";
        tbody.innerHTML = filtered.map(t =>
          '<tr>' +
            '<td>' + t.id + '</td>' +
            '<td>' + escapeHtml(t.date) + '</td>' +
            '<td><span class="badge badge-' + t.type + '">' + t.type + '</span></td>' +
            '<td>' + escapeHtml(t.category) + '</td>' +
            '<td class="num">' + t.amount.toFixed(2) + '</td>' +
            '<td>' + escapeHtml(t.description || "—") + '</td>' +
            '<td><button class="danger" style="padding:4px 8px;font-size:0.75rem" onclick="delTx(' + t.id + ')">Delete</button></td>' +
          '</tr>'
        ).join("");
      }
    }

    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
    }

    window.delTx = function(id) {
      if (!confirm("Delete transaction ID " + id + "?")) return;
      transactions = transactions.filter(t => t.id !== id);
      save();
      render();
    };

    document.querySelectorAll(".type-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".type-tab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentType = btn.dataset.type;
        renderCategories();
      });
    });

    document.getElementById("txForm").addEventListener("submit", e => {
      e.preventDefault();
      errorEl.textContent = "";
      const amount = parseFloat(amountEl.value);
      if (!Number.isFinite(amount) || amount <= 0) {
        errorEl.textContent = "Amount must be greater than zero.";
        return;
      }
      const date = dateEl.value;
      if (!date) {
        errorEl.textContent = "Please select a valid date.";
        return;
      }
      transactions.push({
        id: nextId(),
        date,
        type: currentType,
        category: categoryEl.value,
        amount,
        description: descEl.value.trim().replace(/\|/g, "/")
      });
      save();
      amountEl.value = "";
      descEl.value = "";
      render();
    });

    filterTypeEl.addEventListener("change", render);
    searchEl.addEventListener("input", render);

    document.getElementById("btnSample").addEventListener("click", () => {
      transactions = [
        { id: 1, date: "2026-10-29", type: "INCOME", category: "Salary", amount: 50000, description: "Monthly salary" },
        { id: 2, date: "2026-10-29", type: "EXPENSE", category: "Food", amount: 4000, description: "Groceries" },
        { id: 3, date: "2026-10-29", type: "EXPENSE", category: "Travel", amount: 3000, description: "Commute & fuel" },
        { id: 4, date: "2026-10-29", type: "EXPENSE", category: "Bills", amount: 5000, description: "Utilities & internet" },
        { id: 5, date: "2026-10-29", type: "INVESTMENT", category: "Gold", amount: 5000, description: "Digital gold" },
        { id: 6, date: "2026-10-29", type: "INVESTMENT", category: "Mutual Funds", amount: 5000, description: "Monthly contribution" }
      ];
      save();
      render();
    });

    document.getElementById("btnExport").addEventListener("click", () => {
      const lines = transactions.map(t =>
        [t.id, t.date, t.type, t.category, t.amount, (t.description || "").replace(/\|/g, "/")].join("|")
      ).join("\n");
      const blob = new Blob([lines], { type: "text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "transactions.txt";
      a.click();
      URL.revokeObjectURL(a.href);
    });

    document.getElementById("btnClear").addEventListener("click", () => {
      if (!confirm("Clear all saved transactions?")) return;
      transactions = [];
      save();
      render();
    });

    renderCategories();
    render();
  </script>
</body>
</html>`;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, service: "personal-expense-tracker" });
    }
    return new Response(HTML, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  },
};
