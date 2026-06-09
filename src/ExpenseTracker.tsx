import React, { useState, useReducer, useCallback, useMemo } from "react";
import {
  Trash2,
  Edit2,
  TrendingUp,
  TrendingDown,
  Filter,
  Download,
  AlertCircle,
  DollarSign,
  Calendar,
  BarChart3,
  X,
  Check,
} from "lucide-react";

// Types
interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
  createdAt: string;
}

interface BudgetLimit {
  category: string;
  limit: number;
  month: string;
}

interface FilterState {
  type: "all" | "income" | "expense";
  category: "all" | string;
  startDate: string;
  endDate: string;
}

type Action =
  | { type: "ADD_TRANSACTION"; payload: Transaction }
  | { type: "DELETE_TRANSACTION"; payload: string }
  | { type: "UPDATE_TRANSACTION"; payload: Transaction }
  | { type: "SET_TRANSACTIONS"; payload: Transaction[] }
  | { type: "SET_BUDGET_LIMIT"; payload: BudgetLimit }
  | { type: "SET_BUDGET_LIMITS"; payload: BudgetLimit[] };

interface AppState {
  transactions: Transaction[];
  budgetLimits: BudgetLimit[];
}

// Categories
const EXPENSE_CATEGORIES = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Utilities",
  "Healthcare",
  "Education",
  "Other",
];

const INCOME_CATEGORIES = ["Salary", "Freelance", "Investment", "Other"];

// Reducer
const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t,
        ),
      };
    case "SET_TRANSACTIONS":
      return { ...state, transactions: action.payload };
    case "SET_BUDGET_LIMIT":
      return {
        ...state,
        budgetLimits: [
          ...state.budgetLimits.filter(
            (b) =>
              !(
                b.category === action.payload.category &&
                b.month === action.payload.month
              ),
          ),
          action.payload,
        ],
      };
    case "SET_BUDGET_LIMITS":
      return { ...state, budgetLimits: action.payload };
    default:
      return state;
  }
};

// Components
const TransactionForm: React.FC<{
  onAdd: (transaction: Transaction) => void;
  editingTransaction?: Transaction;
  onUpdate?: (transaction: Transaction) => void;
  onCancel?: () => void;
}> = ({ onAdd, editingTransaction, onUpdate, onCancel }) => {
  const [formData, setFormData] = useState({
    description: editingTransaction?.description || "",
    amount: editingTransaction?.amount || "",
    type: (editingTransaction?.type || "expense") as "income" | "expense",
    category: editingTransaction?.category || "",
    date: editingTransaction?.date || new Date().toISOString().split("T")[0],
  });

  const categories =
    formData.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description || !formData.amount || !formData.category) {
      alert("Please fill in all fields");
      return;
    }

    const transaction: Transaction = {
      id: editingTransaction?.id || Math.random().toString(36).substr(2, 9),
      description: formData.description,
      amount: parseFloat(formData.amount as any),
      type: formData.type,
      category: formData.category,
      date: formData.date,
      createdAt: editingTransaction?.createdAt || new Date().toISOString(),
    };

    if (editingTransaction && onUpdate) {
      onUpdate(transaction);
    } else {
      onAdd(transaction);
    }

    setFormData({
      description: "",
      amount: "",
      type: "expense",
      category: "",
      date: new Date().toISOString().split("T")[0],
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4"
    >
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        {editingTransaction ? "Edit Transaction" : "Add Transaction"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Description
          </label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-slate-800 dark:text-white"
            placeholder="e.g., Grocery shopping"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Amount
          </label>
          <input
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={(e) =>
              setFormData({ ...formData, amount: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-slate-800 dark:text-white"
            placeholder="0.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Type
          </label>
          <select
            value={formData.type}
            onChange={(e) =>
              setFormData({
                ...formData,
                type: e.target.value as "income" | "expense",
                category: "",
              })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-slate-800 dark:text-white"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Category
          </label>
          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-slate-800 dark:text-white"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Date
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition flex items-center justify-center gap-2"
        >
          <Check size={18} />
          {editingTransaction ? "Update" : "Add Transaction"}
        </button>
        {editingTransaction && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg hover:bg-slate-400 dark:hover:bg-slate-600 transition"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </form>
  );
};

const BudgetLimitForm: React.FC<{
  onSetLimit: (limit: BudgetLimit) => void;
}> = ({ onSetLimit }) => {
  const [formData, setFormData] = useState({
    category: "",
    limit: "",
    month: new Date().toISOString().substring(0, 7),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category || !formData.limit) {
      alert("Please fill in all fields");
      return;
    }

    onSetLimit({
      category: formData.category,
      limit: parseFloat(formData.limit as any),
      month: formData.month,
    });

    setFormData({
      category: "",
      limit: "",
      month: new Date().toISOString().substring(0, 7),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900 dark:to-emerald-800 p-6 rounded-xl border border-emerald-200 dark:border-emerald-700 shadow-sm space-y-4"
    >
      <h2 className="text-xl font-semibold text-emerald-900 dark:text-emerald-50">
        Set Budget Limit
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-emerald-900 dark:text-emerald-200 mb-2">
            Category
          </label>
          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="w-full px-3 py-2 border border-emerald-300 dark:border-emerald-600 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none dark:bg-emerald-800 dark:text-white"
          >
            <option value="">Select category</option>
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-emerald-900 dark:text-emerald-200 mb-2">
            Monthly Limit
          </label>
          <input
            type="number"
            step="0.01"
            value={formData.limit}
            onChange={(e) =>
              setFormData({ ...formData, limit: e.target.value })
            }
            className="w-full px-3 py-2 border border-emerald-300 dark:border-emerald-600 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none dark:bg-emerald-800 dark:text-white"
            placeholder="0.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-emerald-900 dark:text-emerald-200 mb-2">
            Month
          </label>
          <input
            type="month"
            value={formData.month}
            onChange={(e) =>
              setFormData({ ...formData, month: e.target.value })
            }
            className="w-full px-3 py-2 border border-emerald-300 dark:border-emerald-600 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none dark:bg-emerald-800 dark:text-white"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 rounded-lg transition"
      >
        Set Budget Limit
      </button>
    </form>
  );
};

const DashboardSummary: React.FC<{
  transactions: Transaction[];
  budgetLimits: BudgetLimit[];
}> = ({ transactions, budgetLimits }) => {
  const currentMonth = new Date().toISOString().substring(0, 7);

  const monthlyTransactions = useMemo(
    () => transactions.filter((t) => t.date.substring(0, 7) === currentMonth),
    [transactions, currentMonth],
  );

  const totalIncome = useMemo(
    () =>
      monthlyTransactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0),
    [monthlyTransactions],
  );

  const totalExpense = useMemo(
    () =>
      monthlyTransactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0),
    [monthlyTransactions],
  );

  const balance = totalIncome - totalExpense;

  const budgetAlerts = useMemo(() => {
    return EXPENSE_CATEGORIES.map((category) => {
      const budgetLimit = budgetLimits.find(
        (b) => b.category === category && b.month === currentMonth,
      );
      if (!budgetLimit) return null;

      const spent = monthlyTransactions
        .filter((t) => t.type === "expense" && t.category === category)
        .reduce((sum, t) => sum + t.amount, 0);

      const percentage = (spent / budgetLimit.limit) * 100;
      const isExceeded = spent > budgetLimit.limit;

      return {
        category,
        spent,
        limit: budgetLimit.limit,
        percentage,
        isExceeded,
      };
    }).filter(Boolean);
  }, [monthlyTransactions, budgetLimits, currentMonth]);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 p-6 rounded-xl border border-green-200 dark:border-green-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700 dark:text-green-200">
                Total Income
              </p>
              <p className="text-3xl font-bold text-green-900 dark:text-green-50 mt-2">
                ${totalIncome.toFixed(2)}
              </p>
            </div>
            <TrendingUp
              className="text-green-600 dark:text-green-400"
              size={32}
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900 dark:to-red-800 p-6 rounded-xl border border-red-200 dark:border-red-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-700 dark:text-red-200">
                Total Expense
              </p>
              <p className="text-3xl font-bold text-red-900 dark:text-red-50 mt-2">
                ${totalExpense.toFixed(2)}
              </p>
            </div>
            <TrendingDown
              className="text-red-600 dark:text-red-400"
              size={32}
            />
          </div>
        </div>

        <div
          className={`bg-gradient-to-br p-6 rounded-xl border ${
            balance >= 0
              ? "from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 border-blue-200 dark:border-blue-700"
              : "from-orange-50 to-orange-100 dark:from-orange-900 dark:to-orange-800 border-orange-200 dark:border-orange-700"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p
                className={`text-sm font-medium ${
                  balance >= 0
                    ? "text-blue-700 dark:text-blue-200"
                    : "text-orange-700 dark:text-orange-200"
                }`}
              >
                Balance
              </p>
              <p
                className={`text-3xl font-bold mt-2 ${
                  balance >= 0
                    ? "text-blue-900 dark:text-blue-50"
                    : "text-orange-900 dark:text-orange-50"
                }`}
              >
                ${balance.toFixed(2)}
              </p>
            </div>
            <DollarSign
              className={
                balance >= 0
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-orange-600 dark:text-orange-400"
              }
              size={32}
            />
          </div>
        </div>
      </div>

      {/* Budget Alerts */}
      {budgetAlerts.length > 0 && (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <AlertCircle size={20} className="text-amber-500" />
            Budget Alerts
          </h3>
          <div className="space-y-3">
            {budgetAlerts.map((alert) => (
              <div key={alert!.category}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-slate-900 dark:text-white">
                    {alert!.category}
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      alert!.isExceeded
                        ? "text-red-600 dark:text-red-400"
                        : "text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    ${alert!.spent.toFixed(2)} / ${alert!.limit.toFixed(2)}
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      alert!.percentage > 100
                        ? "bg-red-500"
                        : alert!.percentage > 80
                          ? "bg-amber-500"
                          : "bg-green-500"
                    }`}
                    style={{ width: `${Math.min(alert!.percentage, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const TransactionList: React.FC<{
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onEdit: (transaction: Transaction) => void;
  filters: FilterState;
}> = ({ transactions, onDelete, onEdit, filters }) => {
  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (filters.type !== "all" && t.type !== filters.type) return false;
      if (filters.category !== "all" && t.category !== filters.category)
        return false;
      if (filters.startDate && t.date < filters.startDate) return false;
      if (filters.endDate && t.date > filters.endDate) return false;
      return true;
    });
  }, [transactions, filters]);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 size={20} />
          Transaction History
        </h2>
      </div>

      <div className="divide-y divide-slate-200 dark:divide-slate-700">
        {filteredTransactions.length === 0 ? (
          <div className="p-6 text-center text-slate-500 dark:text-slate-400">
            No transactions found
          </div>
        ) : (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition"
            >
              <div className="flex-1">
                <p className="font-medium text-slate-900 dark:text-white">
                  {transaction.description}
                </p>
                <div className="flex items-center gap-4 mt-1 text-sm text-slate-600 dark:text-slate-400">
                  <span>{transaction.category}</span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(transaction.date).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className={`text-right ${
                    transaction.type === "income"
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  <p className="text-lg font-semibold">
                    {transaction.type === "income" ? "+" : "-"}$
                    {transaction.amount.toFixed(2)}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(transaction)}
                    className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg text-blue-600 dark:text-blue-400 transition"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(transaction.id)}
                    className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg text-red-600 dark:text-red-400 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const FilterPanel: React.FC<{
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}> = ({ filters, onFilterChange }) => {
  const handleCategoryFilter = (category: string) => {
    onFilterChange({ ...filters, category });
  };

  const allCategories = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
      <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
        <Filter size={18} />
        Filters
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Type
          </label>
          <select
            value={filters.type}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                type: e.target.value as "all" | "income" | "expense",
              })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-slate-700 dark:text-white"
          >
            <option value="all">All Transactions</option>
            <option value="income">Income Only</option>
            <option value="expense">Expense Only</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleCategoryFilter(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-slate-700 dark:text-white"
          >
            <option value="all">All Categories</option>
            {allCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Start Date
          </label>
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) =>
              onFilterChange({ ...filters, startDate: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-slate-700 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            End Date
          </label>
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) =>
              onFilterChange({ ...filters, endDate: e.target.value })
            }
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-slate-700 dark:text-white"
          />
        </div>

        <button
          onClick={() =>
            onFilterChange({
              type: "all",
              category: "all",
              startDate: "",
              endDate: "",
            })
          }
          className="w-full py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

// Main App Component
const ExpenseTracker: React.FC = () => {
  const [state, dispatch] = useReducer(appReducer, {
    transactions: [],
    budgetLimits: [],
  });

  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    type: "all",
    category: "all",
    startDate: "",
    endDate: "",
  });
  const [activeTab, setActiveTab] = useState<"dashboard" | "transactions">(
    "dashboard",
  );

  // Load from localStorage
  React.useEffect(() => {
    const saved = localStorage.getItem("expenseTrackerData");
    if (saved) {
      const data = JSON.parse(saved);
      dispatch({ type: "SET_TRANSACTIONS", payload: data.transactions });
      dispatch({ type: "SET_BUDGET_LIMITS", payload: data.budgetLimits });
    }
  }, []);

  // Save to localStorage
  React.useEffect(() => {
    localStorage.setItem(
      "expenseTrackerData",
      JSON.stringify({
        transactions: state.transactions,
        budgetLimits: state.budgetLimits,
      }),
    );
  }, [state]);

  const handleAddTransaction = useCallback((transaction: Transaction) => {
    dispatch({ type: "ADD_TRANSACTION", payload: transaction });
    setEditingTransaction(null);
  }, []);

  const handleDeleteTransaction = useCallback((id: string) => {
    if (confirm("Are you sure you want to delete this transaction?")) {
      dispatch({ type: "DELETE_TRANSACTION", payload: id });
    }
  }, []);

  const handleUpdateTransaction = useCallback((transaction: Transaction) => {
    dispatch({ type: "UPDATE_TRANSACTION", payload: transaction });
    setEditingTransaction(null);
  }, []);

  const handleSetBudgetLimit = useCallback((limit: BudgetLimit) => {
    dispatch({ type: "SET_BUDGET_LIMIT", payload: limit });
  }, []);

  const handleExportData = useCallback(() => {
    const dataStr = JSON.stringify(state, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `expense-tracker-${new Date().toISOString().substring(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const handleExportCSV = useCallback(() => {
    const headers = ["Date", "Description", "Type", "Category", "Amount"].join(
      ",",
    );
    const rows = state.transactions.map((t) =>
      [t.date, `"${t.description}"`, t.type, t.category, t.amount].join(","),
    );
    const csv = [headers, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `expense-tracker-${new Date().toISOString().substring(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }, [state]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
              Expense Tracker
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Manage your finances with ease
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExportData}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              <Download size={18} />
              <span className="hidden sm:inline">Export JSON</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition"
            >
              <Download size={18} />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Tabs */}
        <div className="flex gap-4 border-b border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`px-4 py-2 font-medium transition ${
              activeTab === "dashboard"
                ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("transactions")}
            className={`px-4 py-2 font-medium transition ${
              activeTab === "transactions"
                ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            Transactions
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <TransactionForm
            onAdd={handleAddTransaction}
            editingTransaction={editingTransaction || undefined}
            onUpdate={handleUpdateTransaction}
            onCancel={() => setEditingTransaction(null)}
          />

          <BudgetLimitForm onSetLimit={handleSetBudgetLimit} />

          {activeTab === "dashboard" && (
            <DashboardSummary
              transactions={state.transactions}
              budgetLimits={state.budgetLimits}
            />
          )}

          {activeTab === "transactions" && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1">
                <FilterPanel filters={filters} onFilterChange={setFilters} />
              </div>
              <div className="lg:col-span-3">
                <TransactionList
                  transactions={state.transactions}
                  onDelete={handleDeleteTransaction}
                  onEdit={setEditingTransaction}
                  filters={filters}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseTracker;
