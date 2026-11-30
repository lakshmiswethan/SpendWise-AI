import { FormEvent, ReactNode, useMemo, useState } from "react";

type Page =
  | "Dashboard"
  | "Transactions"
  | "Budgets"
  | "Analytics"
  | "AI Advisor"
  | "Expense Prediction"
  | "Unusual Spending"
  | "My Groups"
  | "Profile"
  | "Settings";
type Transaction = {
  id: number;
  title: string;
  amount: number;
  type: "Expense" | "Income";
  category: string;
  date: string;
  method: string;
  notes?: string;
};
type Budget = { id: number; category: string; limit: number };
type Group = {
  id: number;
  name: string;
  type: "Friends" | "Family" | "Roommates";
  members: number;
  spent: number;
  budget: number;
};

const money = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const categories = [
  "Food",
  "Travel",
  "Shopping",
  "Education",
  "Rent",
  "Healthcare",
  "Bills",
  "Entertainment",
  "Groceries",
  "Personal Care",
  "Salary",
  "Freelance Income",
  "Other",
];
const nav: { label: Page; icon: string }[] = [
  { label: "Dashboard", icon: "home" },
  { label: "Transactions", icon: "swap" },
  { label: "Budgets", icon: "wallet" },
  { label: "Analytics", icon: "chart" },
  { label: "AI Advisor", icon: "spark" },
  { label: "Expense Prediction", icon: "trend" },
  { label: "Unusual Spending", icon: "alert" },
  { label: "My Groups", icon: "users" },
  { label: "Profile", icon: "user" },
  { label: "Settings", icon: "settings" },
];

const initialTransactions: Transaction[] = [
  {
    id: 1,
    title: "Monthly salary",
    amount: 62000,
    type: "Income",
    category: "Salary",
    date: "2025-05-01",
    method: "Bank transfer",
  },
  {
    id: 2,
    title: "Apartment rent",
    amount: 14500,
    type: "Expense",
    category: "Rent",
    date: "2025-05-02",
    method: "UPI",
  },
  {
    id: 3,
    title: "Weekly groceries",
    amount: 2840,
    type: "Expense",
    category: "Groceries",
    date: "2025-05-06",
    method: "Credit card",
  },
  {
    id: 4,
    title: "Metro card",
    amount: 1200,
    type: "Expense",
    category: "Travel",
    date: "2025-05-08",
    method: "UPI",
  },
  {
    id: 5,
    title: "Freelance project",
    amount: 8500,
    type: "Income",
    category: "Freelance Income",
    date: "2025-05-12",
    method: "Bank transfer",
  },
  {
    id: 6,
    title: "Dinner with friends",
    amount: 1850,
    type: "Expense",
    category: "Food",
    date: "2025-05-14",
    method: "UPI",
  },
  {
    id: 7,
    title: "Electricity bill",
    amount: 1960,
    type: "Expense",
    category: "Bills",
    date: "2025-05-17",
    method: "Bank transfer",
  },
];
const initialBudgets: Budget[] = [
  { id: 1, category: "Food", limit: 6000 },
  { id: 2, category: "Groceries", limit: 5000 },
  { id: 3, category: "Travel", limit: 3500 },
  { id: 4, category: "Shopping", limit: 4000 },
];
const initialGroups: Group[] = [
  { id: 1, name: "Weekend Crew", type: "Friends", members: 5, spent: 8450, budget: 15000 },
  { id: 2, name: "Greenwood Home", type: "Roommates", members: 3, spent: 18400, budget: 25000 },
  { id: 3, name: "Family", type: "Family", members: 4, spent: 11200, budget: 20000 },
];

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10M9 20v-6h6v6" />
      </>
    ),
    swap: (
      <>
        <path d="M7 7h12l-3-3m3 3-3 3M17 17H5l3 3m-3-3 3-3" />
      </>
    ),
    wallet: (
      <>
        <path d="M3 6h16v14H3zM3 6l13-3v3M15 12h6v5h-6z" />
      </>
    ),
    chart: (
      <>
        <path d="M4 20V10m6 10V4m6 16v-7m5 7H2" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4zM5 15l.7 2.3L8 18l-2.3.7L5 21l-.7-2.3L2 18l2.3-.7zM19 2l.6 1.4L21 4l-1.4.6L19 6l-.6-1.4L17 4l1.4-.6z" />
      </>
    ),
    trend: (
      <>
        <path d="M3 18 9 12l4 4 8-10" />
        <path d="M15 6h6v6" />
      </>
    ),
    alert: (
      <>
        <path d="M12 3 2.5 20h19zM12 9v4m0 4h.01" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 2a5 5 0 0 1 3 5v2" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1A7 7 0 0 0 15 6l-.3-2.6h-4L10.5 6A7 7 0 0 0 9 7L6.6 6 4.5 9.5l2 1.5a7 7 0 0 0 0 2l-2 1.5L6.6 18 9 17a7 7 0 0 0 1.5 1l.3 2.6h4L15 18a7 7 0 0 0 1.5-1l2.4 1 2-3.5-2-1.5a7 7 0 0 0 .1-1z" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    down: <path d="m6 9 6 6 6-6" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    edit: (
      <>
        <path d="m4 16-1 5 5-1L19 9l-4-4zM13 7l4 4" />
      </>
    ),
    trash: (
      <>
        <path d="M4 7h16M9 3h6l1 4H8zM6 7l1 14h10l1-14" />
      </>
    ),
    arrowUp: (
      <>
        <path d="m12 19V5m-5 5 5-5 5 5" />
      </>
    ),
    arrowDown: (
      <>
        <path d="M12 5v14m-5-5 5 5 5-5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    logout: (
      <>
        <path d="M10 5H4v14h6M14 8l4 4-4 4m4-4H9" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 4 6v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {paths[name] || paths.home}
    </svg>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>;
}
function Badge({
  children,
  tone = "green",
}: {
  children: ReactNode;
  tone?: "green" | "orange" | "red" | "gray";
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
function Progress({ value, warn = false }: { value: number; warn?: boolean }) {
  return (
    <div className="progress">
      <span className={warn ? "warn" : ""} style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  );
}
function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button type={type} onClick={onClick} className={`btn btn-${variant} ${className}`}>
      {children}
    </button>
  );
}

function Donut({ expenses }: { expenses: Transaction[] }) {
  const colors: Record<string, string> = {
    Rent: "#78927d",
    Groceries: "#e6a66c",
    Food: "#d9796f",
    Bills: "#8ba5a2",
    Travel: "#a7957e",
    Shopping: "#c98f9c",
  };
  const grouped = expenses.reduce<Record<string, number>>(
    (a, t) => ({ ...a, [t.category]: (a[t.category] || 0) + t.amount }),
    {},
  );
  const total = Object.values(grouped).reduce((a, b) => a + b, 0) || 1;
  let at = 0;
  const gradient = Object.entries(grouped)
    .map(([cat, val]) => {
      const start = at;
      at += (val / total) * 100;
      return `${colors[cat] || "#b9c5ad"} ${start}% ${at}%`;
    })
    .join(",");
  return (
    <div className="donut-wrap">
      <div className="donut" style={{ background: `conic-gradient(${gradient})` }}>
        <div>
          <strong>{money(total)}</strong>
          <span>Total spent</span>
        </div>
      </div>
      <div className="legend">
        {Object.entries(grouped)
          .slice(0, 5)
          .map(([cat, val]) => (
            <div key={cat}>
              <i style={{ background: colors[cat] || "#b9c5ad" }} />
              <span>{cat}</span>
              <b>{Math.round((val / total) * 100)}%</b>
            </div>
          ))}
      </div>
    </div>
  );
}

function Header({
  page,
  openMenu,
  onAdd,
}: {
  page: Page;
  openMenu: () => void;
  onAdd: () => void;
}) {
  return (
    <header className="topbar">
      <div className="title-row">
        <button className="menu-btn" onClick={openMenu}>
          <Icon name="menu" />
        </button>
        <div>
          <h1>{page}</h1>
          <p>
            {page === "Dashboard"
              ? "Here’s how your money is doing this month."
              : `Manage and understand your ${page.toLowerCase()}.`}
          </p>
        </div>
      </div>
      <div className="top-actions">
        <button className="icon-btn" aria-label="Notifications">
          <Icon name="bell" />
        </button>
        <Button onClick={onAdd}>
          <Icon name="plus" size={18} /> Add transaction
        </Button>
      </div>
    </header>
  );
}

function Dashboard({
  transactions,
  budgets,
  onPage,
  onAdd,
}: {
  transactions: Transaction[];
  budgets: Budget[];
  onPage: (p: Page) => void;
  onAdd: () => void;
}) {
  const income = transactions.filter((t) => t.type === "Income").reduce((a, t) => a + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.type === "Expense")
    .reduce((a, t) => a + t.amount, 0);
  const savings = income ? Math.round(((income - expenses) / income) * 100) : 0;
  const exp = transactions.filter((t) => t.type === "Expense");
  return (
    <div className="page">
      <div className="demo-note">
        <span>
          <Icon name="spark" size={17} />
        </span>
        <div>
          <b>Demo preview</b>
          <p>
            This sample data helps you explore SpendWise. Your own workspace starts fresh after
            registration.
          </p>
        </div>
        <button onClick={onAdd}>Add your first transaction</button>
      </div>
      <div className="filter-row">
        <div className="segmented">
          <button className="active">This month</button>
          <button>Last month</button>
          <button>Last 3 months</button>
          <button>This year</button>
        </div>
        <Button variant="secondary">
          May 1 – May 31 <Icon name="down" size={16} />
        </Button>
      </div>
      <div className="stat-grid">
        <Card className="stat">
          <div className="stat-icon income">
            <Icon name="arrowDown" />
          </div>
          <div>
            <span>Total income</span>
            <strong>{money(income)}</strong>
            <small className="positive">↑ 8.4% from last month</small>
          </div>
        </Card>
        <Card className="stat">
          <div className="stat-icon expense">
            <Icon name="arrowUp" />
          </div>
          <div>
            <span>Total expenses</span>
            <strong>{money(expenses)}</strong>
            <small>↓ 3.2% from last month</small>
          </div>
        </Card>
        <Card className="stat">
          <div className="stat-icon balance">
            <Icon name="wallet" />
          </div>
          <div>
            <span>Remaining balance</span>
            <strong>{money(income - expenses)}</strong>
            <small>Available to save or spend</small>
          </div>
        </Card>
        <Card className="stat">
          <div className="stat-icon saving">
            <Icon name="trend" />
          </div>
          <div>
            <span>Savings rate</span>
            <strong>{savings}%</strong>
            <small className="positive">Great progress this month</small>
          </div>
        </Card>
      </div>
      <div className="dashboard-grid">
        <Card className="wide">
          <div className="card-head">
            <div>
              <h2>Income vs expenses</h2>
              <p>Your money flow over the last 6 months</p>
            </div>
            <Badge>Monthly</Badge>
          </div>
          <div className="bar-chart">
            <div className="y-labels">
              <span>₹80k</span>
              <span>₹60k</span>
              <span>₹40k</span>
              <span>₹20k</span>
              <span>₹0</span>
            </div>
            {["Dec", "Jan", "Feb", "Mar", "Apr", "May"].map((m, i) => (
              <div className="bar-group" key={m}>
                <div className="bars">
                  <i style={{ height: `${[68, 72, 65, 78, 70, 82][i]}%` }} />
                  <i style={{ height: `${[44, 52, 48, 57, 50, 28][i]}%` }} />
                </div>
                <span>{m}</span>
              </div>
            ))}
          </div>
          <div className="chart-key">
            <span>
              <i className="income-key" />
              Income
            </span>
            <span>
              <i className="expense-key" />
              Expenses
            </span>
          </div>
        </Card>
        <Card>
          <div className="card-head">
            <div>
              <h2>Spending by category</h2>
              <p>Where your money went</p>
            </div>
            <button className="text-btn" onClick={() => onPage("Analytics")}>
              Details <Icon name="chevron" size={15} />
            </button>
          </div>
          <Donut expenses={exp} />
        </Card>
        <Card className="wide transactions-card">
          <div className="card-head">
            <div>
              <h2>Recent transactions</h2>
              <p>Your latest money activity</p>
            </div>
            <button className="text-btn" onClick={() => onPage("Transactions")}>
              View all <Icon name="chevron" size={15} />
            </button>
          </div>
          <div className="transaction-list">
            {transactions
              .slice(-5)
              .reverse()
              .map((t) => (
                <div className="transaction-row" key={t.id}>
                  <div className={`category-icon ${t.type.toLowerCase()}`}>
                    <Icon name={t.type === "Income" ? "arrowDown" : "arrowUp"} size={18} />
                  </div>
                  <div className="transaction-name">
                    <b>{t.title}</b>
                    <span>
                      {t.category} ·{" "}
                      {new Date(t.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>
                  <Badge tone="gray">{t.method}</Badge>
                  <strong className={t.type === "Income" ? "positive" : "negative"}>
                    {t.type === "Income" ? "+" : "−"}
                    {money(t.amount)}
                  </strong>
                </div>
              ))}
          </div>
        </Card>
        <Card>
          <div className="card-head">
            <div>
              <h2>Budget progress</h2>
              <p>Stay on track this month</p>
            </div>
            <button className="text-btn" onClick={() => onPage("Budgets")}>
              Manage
            </button>
          </div>
          <div className="budget-mini">
            {budgets.slice(0, 4).map((b) => {
              const used = exp
                .filter((t) => t.category === b.category)
                .reduce((a, t) => a + t.amount, 0);
              const pct = (used / b.limit) * 100;
              return (
                <div key={b.id}>
                  <div>
                    <b>{b.category}</b>
                    <span>
                      {money(used)} of {money(b.limit)}
                    </span>
                  </div>
                  <Progress value={pct} warn={pct > 80} />
                </div>
              );
            })}
          </div>
        </Card>
      </div>
      <Card className="insight-strip">
        <div className="insight-icon">
          <Icon name="spark" />
        </div>
        <div>
          <Badge>Smart insight</Badge>
          <h3>You’re spending less and saving more.</h3>
          <p>
            Your expenses are 3.2% lower than last month. Keep it up and you could save an extra
            ₹2,100 this month.
          </p>
        </div>
        <Button variant="secondary" onClick={() => onPage("AI Advisor")}>
          View more insights <Icon name="chevron" size={16} />
        </Button>
      </Card>
    </div>
  );
}

function Transactions({
  items,
  setItems,
  onAdd,
  toast,
}: {
  items: Transaction[];
  setItems: (v: Transaction[]) => void;
  onAdd: () => void;
  toast: (s: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const filtered = items.filter(
    (t) =>
      (t.title + t.category).toLowerCase().includes(query.toLowerCase()) &&
      (type === "All" || t.type === type),
  );
  const remove = (id: number) => {
    if (confirm("Delete this transaction? This action cannot be undone.")) {
      setItems(items.filter((t) => t.id !== id));
      toast("Transaction deleted");
    }
  };
  return (
    <div className="page">
      <Card>
        <div className="list-toolbar">
          <div className="search">
            <Icon name="search" size={18} />
            <input
              placeholder="Search transactions…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>All</option>
            <option>Income</option>
            <option>Expense</option>
          </select>
          <Button onClick={onAdd}>
            <Icon name="plus" size={17} /> Add new
          </Button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Category</th>
                <th>Date</th>
                <th>Payment method</th>
                <th>Amount</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td>
                    <div className="table-title">
                      <span className={`category-icon ${t.type.toLowerCase()}`}>
                        <Icon name={t.type === "Income" ? "arrowDown" : "arrowUp"} size={17} />
                      </span>
                      <b>{t.title}</b>
                    </div>
                  </td>
                  <td>
                    <Badge tone="gray">{t.category}</Badge>
                  </td>
                  <td>
                    {new Date(t.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td>{t.method}</td>
                  <td className={t.type === "Income" ? "positive" : "negative"}>
                    <b>
                      {t.type === "Income" ? "+" : "−"}
                      {money(t.amount)}
                    </b>
                  </td>
                  <td>
                    <button className="row-action" aria-label="Delete" onClick={() => remove(t.id)}>
                      <Icon name="trash" size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && (
            <Empty
              title="No transactions found"
              text="Try a different search, or add a new transaction."
              action={onAdd}
            />
          )}
        </div>
      </Card>
    </div>
  );
}

function Budgets({
  budgets,
  setBudgets,
  transactions,
  toast,
}: {
  budgets: Budget[];
  setBudgets: (v: Budget[]) => void;
  transactions: Transaction[];
  toast: (s: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState("Food");
  const [limit, setLimit] = useState("");
  const expenses = transactions.filter((t) => t.type === "Expense");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!limit) return;
    setBudgets([...budgets, { id: Date.now(), category, limit: Number(limit) }]);
    setOpen(false);
    setLimit("");
    toast("Budget created successfully");
  };
  return (
    <div className="page">
      <div className="section-intro">
        <div>
          <h2>Your monthly budgets</h2>
          <p>Simple limits help you spend confidently, without surprises.</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Icon name="plus" size={18} /> Create budget
        </Button>
      </div>
      <div className="budget-grid">
        {budgets.map((b) => {
          const used = expenses
            .filter((t) => t.category === b.category)
            .reduce((a, t) => a + t.amount, 0);
          const pct = Math.round((used / b.limit) * 100);
          return (
            <Card className="budget-card" key={b.id}>
              <div className="budget-card-head">
                <div className="budget-symbol">{b.category[0]}</div>
                <button
                  onClick={() => {
                    setBudgets(budgets.filter((x) => x.id !== b.id));
                    toast("Budget removed");
                  }}
                >
                  <Icon name="trash" size={17} />
                </button>
              </div>
              <h3>{b.category}</h3>
              <div className="big-budget">
                <strong>{money(used)}</strong>
                <span>of {money(b.limit)}</span>
              </div>
              <Progress value={pct} warn={pct > 80} />
              <div className="budget-foot">
                <span>{pct}% used</span>
                <b>{money(Math.max(b.limit - used, 0))} left</b>
              </div>
              {pct > 80 && (
                <p className="budget-warning">
                  You’re close to this limit. A little care can keep you on track.
                </p>
              )}
            </Card>
          );
        })}
        <button className="add-budget-card" onClick={() => setOpen(true)}>
          <span>
            <Icon name="plus" />
          </span>
          <b>Add category budget</b>
          <small>Set a comfortable monthly limit</small>
        </button>
      </div>
      {open && (
        <Modal title="Create a monthly budget" close={() => setOpen(false)}>
          <form onSubmit={submit} className="form">
            <label>
              Category
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories
                  .filter((c) => !["Salary", "Freelance Income"].includes(c))
                  .map((c) => (
                    <option key={c}>{c}</option>
                  ))}
              </select>
            </label>
            <label>
              Monthly limit (₹)
              <input
                type="number"
                min="1"
                required
                placeholder="e.g. 5,000"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
              />
            </label>
            <div className="modal-actions">
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Create budget</Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Analytics({ transactions }: { transactions: Transaction[] }) {
  const expenses = transactions.filter((t) => t.type === "Expense");
  return (
    <div className="page">
      <div className="stat-grid compact">
        <Card className="stat">
          <div className="stat-icon income">
            <Icon name="trend" />
          </div>
          <div>
            <span>Average monthly spend</span>
            <strong>{money(expenses.reduce((a, t) => a + t.amount, 0))}</strong>
            <small>Based on your available history</small>
          </div>
        </Card>
        <Card className="stat">
          <div className="stat-icon saving">
            <Icon name="chart" />
          </div>
          <div>
            <span>Best savings month</span>
            <strong>May</strong>
            <small className="positive">Your strongest month so far</small>
          </div>
        </Card>
        <Card className="stat">
          <div className="stat-icon expense">
            <Icon name="arrowUp" />
          </div>
          <div>
            <span>Top category</span>
            <strong>Rent</strong>
            <small>Your largest regular expense</small>
          </div>
        </Card>
      </div>
      <div className="dashboard-grid">
        <Card className="wide">
          <div className="card-head">
            <div>
              <h2>Monthly spending trend</h2>
              <p>A simple look at how spending is changing</p>
            </div>
            <Badge>Last 6 months</Badge>
          </div>
          <div className="line-chart">
            <svg viewBox="0 0 700 220" preserveAspectRatio="none">
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7e9b82" stopOpacity=".3" />
                  <stop offset="100%" stopColor="#7e9b82" stopOpacity=".02" />
                </linearGradient>
              </defs>
              <path
                className="area"
                d="M0 140 C70 120,90 150,140 120 S230 80,280 105 S360 155,420 130 S500 75,560 95 S650 65,700 75 L700 220 L0 220Z"
              />
              <path
                className="line"
                d="M0 140 C70 120,90 150,140 120 S230 80,280 105 S360 155,420 130 S500 75,560 95 S650 65,700 75"
              />
            </svg>
            <div>
              {["Dec", "Jan", "Feb", "Mar", "Apr", "May"].map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        </Card>
        <Card>
          <div className="card-head">
            <div>
              <h2>Category breakdown</h2>
              <p>Your current expense mix</p>
            </div>
          </div>
          <Donut expenses={expenses} />
        </Card>
      </div>
    </div>
  );
}

function Advisor({ transactions }: { transactions: Transaction[] }) {
  const total = transactions.filter((t) => t.type === "Expense").reduce((a, t) => a + t.amount, 0);
  const insights = [
    {
      icon: "trend",
      tone: "green",
      title: "Your savings are moving in the right direction",
      text: `You kept ${money(Math.max(62000 - total, 0))} after expenses in this preview. Consider moving a fixed amount to savings early each month.`,
      action: "Set a savings goal",
    },
    {
      icon: "wallet",
      tone: "orange",
      title: "Make food spending a little lighter",
      text: "Planning three home-cooked dinners each week could help you save around ₹500 next month without a big lifestyle change.",
      action: "Review food expenses",
    },
    {
      icon: "spark",
      tone: "green",
      title: "Try a more comfortable shopping limit",
      text: "A ₹3,500 shopping budget leaves room for treats while giving your savings a little more space to grow.",
      action: "Create this budget",
    },
  ];
  return (
    <div className="page">
      <div className="advisor-hero">
        <div className="ai-orb">
          <Icon name="spark" size={30} />
        </div>
        <div>
          <Badge>Personal AI advisor</Badge>
          <h2>Small steps can make a big difference.</h2>
          <p>
            These ideas use your spending patterns to help you save more comfortably. No complicated
            financial language, just practical suggestions.
          </p>
        </div>
      </div>
      <div className="advisor-grid">
        {insights.map((x, i) => (
          <Card className="advice-card" key={x.title}>
            <div className={`advice-icon ${x.tone}`}>
              <Icon name={x.icon} />
            </div>
            <div>
              <small>INSIGHT {i + 1}</small>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <button className="text-btn">
                {x.action} <Icon name="chevron" size={15} />
              </button>
            </div>
          </Card>
        ))}
      </div>
      <Card className="summary-box">
        <div>
          <h2>Your May money summary</h2>
          <p>
            You earned steadily, kept essential spending under control, and spent less than last
            month. Your next helpful step is to set up an automatic savings transfer.
          </p>
        </div>
        <div className="score">
          <strong>82</strong>
          <span>Money wellness</span>
        </div>
      </Card>
    </div>
  );
}

function Prediction() {
  const predicted = [
    ["Rent", 14500, 95],
    ["Groceries", 3300, 58],
    ["Food", 2800, 44],
    ["Bills", 2100, 36],
    ["Travel", 1500, 25],
  ];
  return (
    <div className="page">
      <div className="prediction-hero">
        <div>
          <Badge>Next month estimate</Badge>
          <p>Predicted total expenses</p>
          <h2>₹27,950</h2>
          <span>About ₹1,240 more than this month</span>
        </div>
        <div className="estimate-note">
          <Icon name="spark" />
          <p>
            <b>This is an estimate, not a guarantee.</b>
            <br />
            It’s based on your recent spending and regular payments.
          </p>
        </div>
      </div>
      <div className="dashboard-grid">
        <Card className="wide">
          <div className="card-head">
            <div>
              <h2>Actual vs predicted spending</h2>
              <p>See how the next month may compare</p>
            </div>
          </div>
          <div className="prediction-chart">
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => (
              <div key={m}>
                <div
                  className={`prediction-bar ${i === 5 ? "future" : ""}`}
                  style={{ height: `${[56, 65, 60, 72, 61, 66][i]}%` }}
                >
                  {i === 5 && <span>Estimate</span>}
                </div>
                <small>{m}</small>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <div className="card-head">
            <div>
              <h2>By category</h2>
              <p>Expected spending next month</p>
            </div>
          </div>
          <div className="predict-list">
            {predicted.map(([name, val, pct]) => (
              <div key={name as string}>
                <div>
                  <b>{name}</b>
                  <strong>{money(val as number)}</strong>
                </div>
                <Progress value={pct as number} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Unusual({ transactions }: { transactions: Transaction[] }) {
  const flagged = transactions
    .filter((t) => t.type === "Expense")
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 2);
  return (
    <div className="page">
      <Card className="safe-banner">
        <div className="safe-icon">
          <Icon name="shield" />
        </div>
        <div>
          <h2>Nothing to worry about</h2>
          <p>
            We found {flagged.length} payments that are a little different from your usual pattern.
            Review them when you have a moment.
          </p>
        </div>
      </Card>
      <div className="section-intro">
        <div>
          <h2>Spending worth a second look</h2>
          <p>Friendly checks based on the amounts and categories you use most often.</p>
        </div>
        <Badge tone="orange">{flagged.length} to review</Badge>
      </div>
      <div className="unusual-list">
        {flagged.map((t, i) => (
          <Card key={t.id} className="unusual-card">
            <div className="flag-icon">
              <Icon name="alert" />
            </div>
            <div className="flag-main">
              <div>
                <Badge tone="orange">{i ? "Higher than usual" : "Large regular payment"}</Badge>
                <h3>{t.title}</h3>
                <p>
                  {t.category} ·{" "}
                  {new Date(t.date).toLocaleDateString("en-IN", { day: "numeric", month: "long" })}
                </p>
              </div>
              <strong>{money(t.amount)}</strong>
            </div>
            <div className="reason">
              <b>Why we noticed it</b>
              <p>
                {i
                  ? "This is about 45% higher than your typical payment in this category."
                  : "This is one of your largest monthly payments. It looks regular, but we check it for you."}
              </p>
              <span>
                <Icon name="spark" size={16} /> Tip:{" "}
                {i
                  ? "Check the receipt to make sure everything looks right."
                  : "If this is your rent, you can mark it as a regular payment."}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Groups({
  groups,
  setGroups,
  toast,
}: {
  groups: Group[];
  setGroups: (v: Group[]) => void;
  toast: (s: string) => void;
}) {
  const [tab, setTab] = useState("My groups");
  const [open, setOpen] = useState(false);
  const tabs = ["My groups", "Shared expenses", "Settlements", "Group budget"];
  return (
    <div className="page">
      <div className="group-tabs">
        {tabs.map((t) => (
          <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      {tab === "My groups" && (
        <>
          <div className="section-intro">
            <div>
              <h2>Money is easier when everyone’s on the same page</h2>
              <p>Keep shared costs clear for friends, family, and roommates.</p>
            </div>
            <div className="button-pair">
              <Button variant="secondary" onClick={() => setOpen(true)}>
                Join with code
              </Button>
              <Button onClick={() => setOpen(true)}>
                <Icon name="plus" size={17} /> Create group
              </Button>
            </div>
          </div>
          <div className="group-grid">
            {groups.map((g) => (
              <Card className="group-card" key={g.id}>
                <div className="group-card-top">
                  <div className={`group-avatar ${g.type.toLowerCase()}`}>
                    <Icon name="users" />
                  </div>
                  <Badge tone="gray">{g.type}</Badge>
                </div>
                <h3>{g.name}</h3>
                <p>{g.members} members · Shared this month</p>
                <strong>{money(g.spent)}</strong>
                <div className="group-budget">
                  <span>Group budget</span>
                  <b>{Math.round((g.spent / g.budget) * 100)}%</b>
                </div>
                <Progress value={(g.spent / g.budget) * 100} />
                <button className="open-group">
                  Open group <Icon name="chevron" size={16} />
                </button>
              </Card>
            ))}
          </div>
        </>
      )}
      {tab === "Shared expenses" && <SharedExpenses toast={toast} />}
      {tab === "Settlements" && <Settlements toast={toast} />}
      {tab === "Group budget" && <GroupBudgets groups={groups} />}
      {open && (
        <GroupModal
          close={() => setOpen(false)}
          add={(g) => {
            setGroups([...groups, g]);
            setOpen(false);
            toast("Group created — invitation code is ready");
          }}
        />
      )}
    </div>
  );
}

function SharedExpenses({ toast }: { toast: (s: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="section-intro">
        <div>
          <h2>Shared expenses</h2>
          <p>
            Only expenses you add here are visible to group members. Personal transactions stay
            private.
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Icon name="plus" size={17} /> Add shared expense
        </Button>
      </div>
      <Card>
        <div className="transaction-list">
          {[
            ["Weekend dinner", "Weekend Crew", 3250, "You paid"],
            ["Water & electricity", "Greenwood Home", 3120, "Rohan paid"],
            ["Family groceries", "Family", 4680, "You paid"],
          ].map((x) => (
            <div className="transaction-row" key={x[0] as string}>
              <div className="category-icon expense">
                <Icon name="users" size={18} />
              </div>
              <div className="transaction-name">
                <b>{x[0]}</b>
                <span>{x[1]} · Equal split</span>
              </div>
              <Badge tone="gray">{x[3]}</Badge>
              <strong>{money(x[2] as number)}</strong>
            </div>
          ))}
        </div>
      </Card>
      {open && (
        <Modal title="Add a shared expense" close={() => setOpen(false)}>
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              setOpen(false);
              toast("Shared expense added and split equally");
            }}
          >
            <div className="form-grid">
              <label>
                Expense title
                <input required placeholder="e.g. Weekend dinner" />
              </label>
              <label>
                Total amount (₹)
                <input type="number" required placeholder="0" />
              </label>
              <label>
                Group
                <select>
                  <option>Weekend Crew</option>
                  <option>Greenwood Home</option>
                  <option>Family</option>
                </select>
              </label>
              <label>
                Paid by
                <select>
                  <option>You</option>
                  <option>Another member</option>
                </select>
              </label>
              <label>
                Split method
                <select>
                  <option>Equal split</option>
                  <option>Custom amount</option>
                  <option>Percentage split</option>
                </select>
              </label>
              <label>
                Date
                <input type="date" required />
              </label>
            </div>
            <div className="split-check">
              <Icon name="check" size={17} />
              <span>Individual shares will be checked to equal the total expense.</span>
            </div>
            <div className="modal-actions">
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add shared expense</Button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
function Settlements({ toast }: { toast: (s: string) => void }) {
  const [settled, setSettled] = useState<string[]>([]);
  const rows = [
    ["You", "Rohan", 1840],
    ["Meera", "You", 920],
    ["Kabir", "You", 560],
  ];
  return (
    <>
      <div className="section-intro">
        <div>
          <h2>Outstanding settlements</h2>
          <p>A clear view of who needs to pay whom.</p>
        </div>
      </div>
      <div className="settlement-grid">
        {rows.map((r) => (
          <Card
            className={`settle-card ${settled.includes(r[0] as string) ? "done" : ""}`}
            key={r[0] as string}
          >
            <div className="settle-people">
              <div>{(r[0] as string)[0]}</div>
              <span>→</span>
              <div>{(r[1] as string)[0]}</div>
            </div>
            <p>
              <b>{r[0]}</b> {settled.includes(r[0] as string) ? "settled with" : "owes"}{" "}
              <b>{r[1]}</b>
            </p>
            <strong>{settled.includes(r[0] as string) ? "Settled" : money(r[2] as number)}</strong>
            {!settled.includes(r[0] as string) && (
              <Button
                variant="secondary"
                onClick={() => {
                  setSettled([...settled, r[0] as string]);
                  toast("Payment marked as settled");
                }}
              >
                Mark as settled
              </Button>
            )}
          </Card>
        ))}
      </div>
    </>
  );
}
function GroupBudgets({ groups }: { groups: Group[] }) {
  return (
    <>
      <div className="section-intro">
        <div>
          <h2>Group budgets</h2>
          <p>Shared monthly limits everyone can understand.</p>
        </div>
      </div>
      <div className="budget-grid">
        {groups.map((g) => (
          <Card className="budget-card" key={g.id}>
            <h3>{g.name}</h3>
            <div className="big-budget">
              <strong>{money(g.spent)}</strong>
              <span>of {money(g.budget)}</span>
            </div>
            <Progress value={(g.spent / g.budget) * 100} />
            <div className="budget-foot">
              <span>{Math.round((g.spent / g.budget) * 100)}% used</span>
              <b>{money(g.budget - g.spent)} left</b>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

function Profile({
  name,
  setName,
  toast,
}: {
  name: string;
  setName: (s: string) => void;
  toast: (s: string) => void;
}) {
  const [draft, setDraft] = useState(name);
  return (
    <div className="page narrow">
      <Card className="profile-card">
        <div className="profile-cover" />
        <div className="profile-main">
          <div className="profile-avatar">{(name || "U")[0].toUpperCase()}</div>
          <div>
            <h2>{name || "Your profile"}</h2>
            <p>Personal SpendWise account</p>
          </div>
        </div>
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            setName(draft);
            toast("Profile updated");
          }}
        >
          <div className="form-grid">
            <label>
              Full name
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Your name"
              />
            </label>
            <label>
              Email address
              <input type="email" defaultValue="you@example.com" />
            </label>
            <label>
              Phone number
              <input placeholder="+91 98765 43210" />
            </label>
            <label>
              Currency
              <select>
                <option>Indian Rupee (₹)</option>
              </select>
            </label>
          </div>
          <Button type="submit">Save changes</Button>
        </form>
      </Card>
    </div>
  );
}
function Settings() {
  return (
    <div className="page narrow">
      <Card>
        <div className="settings-list">
          <div>
            <span className="setting-icon">
              <Icon name="bell" />
            </span>
            <div>
              <b>Smart notifications</b>
              <p>Friendly reminders for budgets, bills, and unusual spending.</p>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
          <div>
            <span className="setting-icon">
              <Icon name="spark" />
            </span>
            <div>
              <b>AI recommendations</b>
              <p>Use your transaction patterns to suggest ways to save.</p>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
          <div>
            <span className="setting-icon">
              <Icon name="shield" />
            </span>
            <div>
              <b>Privacy controls</b>
              <p>Personal transactions are private and never shared automatically.</p>
            </div>
            <button className="text-btn">Review</button>
          </div>
        </div>
      </Card>
      <Card className="privacy-card">
        <Icon name="shield" />
        <div>
          <h3>Your privacy comes first</h3>
          <p>
            Only expenses you explicitly add to a group can be seen by its members. Your personal
            money activity stays yours.
          </p>
        </div>
      </Card>
    </div>
  );
}

function Empty({ title, text, action }: { title: string; text: string; action: () => void }) {
  return (
    <div className="empty">
      <span>
        <Icon name="search" />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      <Button onClick={action}>Add transaction</Button>
    </div>
  );
}
function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.currentTarget === e.target) close();
      }}
    >
      <div className="modal">
        <div className="modal-head">
          <div>
            <Badge>SpendWise</Badge>
            <h2>{title}</h2>
          </div>
          <button onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function TransactionModal({ close, add }: { close: () => void; add: (t: Transaction) => void }) {
  const [type, setType] = useState<"Expense" | "Income">("Expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    add({
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
      category,
      date: (e.currentTarget as HTMLFormElement).date.value,
      method: (e.currentTarget as HTMLFormElement).method.value,
      notes: (e.currentTarget as HTMLFormElement).notes.value,
    });
  };
  return (
    <Modal title="Add a transaction" close={close}>
      <form className="form" onSubmit={submit}>
        <div className="type-toggle">
          <button
            type="button"
            className={type === "Expense" ? "active expense-tab" : ""}
            onClick={() => setType("Expense")}
          >
            <Icon name="arrowUp" /> Expense
          </button>
          <button
            type="button"
            className={type === "Income" ? "active income-tab" : ""}
            onClick={() => setType("Income")}
          >
            <Icon name="arrowDown" /> Income
          </button>
        </div>
        <div className="form-grid">
          <label>
            Title
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What was this for?"
            />
          </label>
          <label>
            Amount (₹)
            <input
              required
              min="1"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
            />
          </label>
          <label>
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <small>We’ll suggest a category based on the title.</small>
          </label>
          <label>
            Date
            <input name="date" type="date" required defaultValue="2025-05-20" />
          </label>
          <label>
            Payment method
            <select name="method">
              <option>UPI</option>
              <option>Credit card</option>
              <option>Debit card</option>
              <option>Cash</option>
              <option>Bank transfer</option>
            </select>
          </label>
          <label>
            Notes (optional)
            <input name="notes" placeholder="Add a short note" />
          </label>
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button type="submit">Save transaction</Button>
        </div>
      </form>
    </Modal>
  );
}
function GroupModal({ close, add }: { close: () => void; add: (g: Group) => void }) {
  const [name, setName] = useState("");
  const [type, setType] = useState<Group["type"]>("Friends");
  const [budget, setBudget] = useState("");
  return (
    <Modal title="Create a group" close={close}>
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();
          add({
            id: Date.now(),
            name,
            type,
            members: 1,
            spent: 0,
            budget: Number(budget) || 10000,
          });
        }}
      >
        <label>
          Group name
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Goa trip"
          />
        </label>
        <div className="form-grid">
          <label>
            Group type
            <select value={type} onChange={(e) => setType(e.target.value as Group["type"])}>
              <option>Friends</option>
              <option>Family</option>
              <option>Roommates</option>
            </select>
          </label>
          <label>
            Monthly budget (optional)
            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="₹ 10,000"
            />
          </label>
        </div>
        <label>
          Description
          <textarea placeholder="What will this group use shared expenses for?" />
        </label>
        <div className="privacy-inline">
          <Icon name="shield" />
          <span>Only people who join with your invitation can access this group.</span>
        </div>
        <div className="modal-actions">
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button type="submit">Create & get invite code</Button>
        </div>
      </form>
    </Modal>
  );
}

function Auth({ onLogin }: { onLogin: (name: string) => void }) {
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [name, setName] = useState("");
  return (
    <div className="auth-page">
      <div className="auth-brand">
        <Logo />
        <div>
          <Badge>Simple on the outside. Smart inside.</Badge>
          <h1>Feel good about your money.</h1>
          <p>
            Track spending, save with confidence, and keep shared expenses simple—all in one
            friendly place.
          </p>
          <div className="auth-points">
            <span>
              <Icon name="check" /> Clear spending insights
            </span>
            <span>
              <Icon name="check" /> Helpful saving suggestions
            </span>
            <span>
              <Icon name="check" /> Private by default
            </span>
          </div>
        </div>
        <small>SpendWise AI · Built to make money feel easier</small>
      </div>
      <div className="auth-panel">
        <div className="auth-card">
          {mode === "login" && (
            <>
              <h2>Welcome back</h2>
              <p>Sign in to continue to your money overview.</p>
              <form
                className="form"
                onSubmit={(e) => {
                  e.preventDefault();
                  onLogin(name || "SpendWise User");
                }}
              >
                <label>
                  Email address
                  <input required type="email" placeholder="you@example.com" />
                </label>
                <label>
                  Password
                  <input required type="password" placeholder="Your password" />
                </label>
                <button type="button" className="forgot-link" onClick={() => setMode("forgot")}>
                  Forgot password?
                </button>
                <Button type="submit" className="full">
                  Sign in
                </Button>
              </form>
              <p className="auth-switch">
                New to SpendWise?{" "}
                <button onClick={() => setMode("register")}>Create an account</button>
              </p>
            </>
          )}
          {mode === "register" && (
            <>
              <h2>Create your account</h2>
              <p>Start with a fresh, private money workspace.</p>
              <form
                className="form"
                onSubmit={(e) => {
                  e.preventDefault();
                  onLogin(name);
                }}
              >
                <label>
                  Your name
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="How should we greet you?"
                  />
                </label>
                <label>
                  Email address
                  <input required type="email" placeholder="you@example.com" />
                </label>
                <label>
                  Create password
                  <input required type="password" minLength={6} />
                </label>
                <Button type="submit" className="full">
                  Create my account
                </Button>
              </form>
              <p className="auth-switch">
                Already have an account? <button onClick={() => setMode("login")}>Sign in</button>
              </p>
            </>
          )}
          {mode === "forgot" && (
            <>
              <h2>Reset your password</h2>
              <p>Enter your email and we’ll send you simple reset instructions.</p>
              <form
                className="form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setMode("login");
                }}
              >
                <label>
                  Email address
                  <input required type="email" placeholder="you@example.com" />
                </label>
                <Button type="submit" className="full">
                  Send reset link
                </Button>
              </form>
              <p className="auth-switch">
                <button onClick={() => setMode("login")}>Back to sign in</button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="logo">
      <span>
        <svg viewBox="0 0 40 40" aria-hidden>
          <path d="M9 14c5-6 14-7 22-3v18c-8 4-17 3-22-3z" />
          <path d="M13 20h14M20 14v12" />
        </svg>
      </span>
      <b>
        SpendWise <em>AI</em>
      </b>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("Dashboard");
  const [sidebar, setSidebar] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
  const [groups, setGroups] = useState<Group[]>(initialGroups);
  const [toast, setToast] = useState("");
  const [loggedIn, setLoggedIn] = useState(true);
  const [name, setName] = useState("");
  const showToast = (s: string) => {
    setToast(s);
    window.setTimeout(() => setToast(""), 2800);
  };
  const addTransaction = (t: Transaction) => {
    setTransactions([...transactions, t]);
    setAddOpen(false);
    showToast("Transaction added successfully");
  };
  const content = useMemo(() => {
    if (page === "Dashboard")
      return (
        <Dashboard
          transactions={transactions}
          budgets={budgets}
          onPage={setPage}
          onAdd={() => setAddOpen(true)}
        />
      );
    if (page === "Transactions")
      return (
        <Transactions
          items={transactions}
          setItems={setTransactions}
          onAdd={() => setAddOpen(true)}
          toast={showToast}
        />
      );
    if (page === "Budgets")
      return (
        <Budgets
          budgets={budgets}
          setBudgets={setBudgets}
          transactions={transactions}
          toast={showToast}
        />
      );
    if (page === "Analytics") return <Analytics transactions={transactions} />;
    if (page === "AI Advisor") return <Advisor transactions={transactions} />;
    if (page === "Expense Prediction") return <Prediction />;
    if (page === "Unusual Spending") return <Unusual transactions={transactions} />;
    if (page === "My Groups")
      return <Groups groups={groups} setGroups={setGroups} toast={showToast} />;
    if (page === "Profile") return <Profile name={name} setName={setName} toast={showToast} />;
    return <Settings />;
  }, [page, transactions, budgets, groups, name]);
  if (!loggedIn)
    return (
      <Auth
        onLogin={(n) => {
          setName(n);
          setTransactions([]);
          setBudgets([]);
          setGroups([]);
          setLoggedIn(true);
          setPage("Dashboard");
        }}
      />
    );
  return (
    <div className="app-shell">
      <aside className={sidebar ? "open" : ""}>
        <div className="sidebar-top">
          <Logo />
          <button className="close-sidebar" onClick={() => setSidebar(false)}>
            <Icon name="close" />
          </button>
        </div>
        <nav>
          {nav.map((n) => (
            <button
              key={n.label}
              className={page === n.label ? "active" : ""}
              onClick={() => {
                setPage(n.label);
                setSidebar(false);
              }}
            >
              <Icon name={n.icon} />
              <span>{n.label}</span>
              {n.label === "AI Advisor" && <i>AI</i>}
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="privacy-mini">
            <Icon name="shield" size={17} />
            <div>
              <b>Private by default</b>
              <span>Your data stays yours</span>
            </div>
          </div>
          <button onClick={() => setLoggedIn(false)}>
            <Icon name="logout" />
            <span>Log out</span>
          </button>
        </div>
      </aside>
      {sidebar && <div className="sidebar-overlay" onClick={() => setSidebar(false)} />}
      <main>
        <Header page={page} openMenu={() => setSidebar(true)} onAdd={() => setAddOpen(true)} />
        {content}
      </main>
      {addOpen && <TransactionModal close={() => setAddOpen(false)} add={addTransaction} />}{" "}
      {toast && (
        <div className="toast">
          <Icon name="check" size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}
