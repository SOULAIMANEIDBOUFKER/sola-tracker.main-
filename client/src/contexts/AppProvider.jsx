import React, { createContext, useEffect, useContext, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const AppContext = createContext();

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
axios.defaults.withCredentials = true;

const defaultExpenseCategories = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Healthcare",
  "Travel",
  "Other",
];

function AppProvider({ children }) {
  // UI/data loading (charts, lists...)
  const [loading, setLoading] = useState(true);

  // Auth loading (first /me check)
  const [authLoading, setAuthLoading] = useState(true);

  // IMPORTANT: start as null (not ''), so checks are predictable
  const [user, setUser] = useState(null);

  const [search, setSearch] = useState("");
  const [budgets, setBudgets] = useState([]);
  const [statistic, setStatistic] = useState(null);
  const [yearData, setYearData] = useState([]);
  const [budgetUsage, setBudgetUsage] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [expenseCategory, setExpenseCategory] = useState(defaultExpenseCategories);

  const navigate = useNavigate();

  // ---------- Auth ----------
  const register = async (formData) => {
    try {
      const { data } = await axios.post("/api/auth/register", formData);
      setUser(data);
      toast.success("Registered successfully");
      navigate("/", { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  const login = async (formData) => {
    try {
      const { data } = await axios.post("/api/auth/login", formData);
      setUser(data);
      toast.success("Logged in successfully");
      navigate("/", { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

 
  const logout = async () => {
    try {
      await axios.post("/api/auth/logout");
      toast.success("Logged out successfully");
    } catch (err) {
      
      const msg = err?.response?.data?.message || "Logout failed (forced local logout)";
      toast.error(msg);
    } finally {
      setUser(null);

     
      setBudgets([]);
      setTransactions([]);
      setStatistic(null);
      setYearData([]);
      setBudgetUsage([]);
      setSearch("");

      setLoading(false);
      navigate("/login", { replace: true });
    }
  };

  const loadUser = useCallback(async () => {
    try {
      const res = await axios.get("/api/auth/me");
      setUser(res.data);
    } catch {
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  // ---------- Transactions ----------
  const addTransaction = async (transaction) => {
    try {
      await axios.post("/api/transactions", transaction);
      await fetchMonthlySummary();
      await getTransactions();
      toast.success("Transaction added");
    } catch {
      toast.error("Add transaction failed");
    }
  };

  const getTransactions = async () => {
    try {
      const { data } = await axios.get("/api/transactions");
      setTransactions(data || []);
      return data || [];
    } catch {
      return [];
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await axios.delete(`/api/transactions/${id}`);
      toast.success("Transaction deleted");
      await getTransactions();
      await fetchMonthlySummary();
    } catch {
      toast.error("Delete transaction failed");
    }
  };

  const fetchMonthlySummary = async () => {
    try {
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth() + 1;
      const { data } = await axios.get(`/api/transactions/summary/${year}/${month}`);
      setStatistic(data);
      return data;
    } catch {
      return null;
    }
  };

  const fetchSummary = async () => {
    try {
      const { data } = await axios.get("/api/transactions/monthly-summary");
      setYearData(data || []);
      return data || [];
    } catch {
      return null;
    }
  };

  // ---------- Budgets ----------
  const addBudget = async (budget) => {
    try {
      await axios.post("/api/budgets", budget);
      toast.success("Budget added");
      await getBudgets();
      await getBudgetUsage();
    } catch {
      toast.error("Add budget failed");
    }
  };

  const getBudgets = async () => {
    try {
      const { data } = await axios.get("/api/budgets");
      const safe = data || [];
      setBudgets(safe);

      const used = safe.map((item) => item.category);
      const available = defaultExpenseCategories.filter((cat) => !used.includes(cat));
      setExpenseCategory(available);

      return safe;
    } catch {
      return null;
    }
  };

  const updateBudget = async (id, updates) => {
    try {
      await axios.put(`/api/budgets/${id}`, updates);
      await getBudgets();
      toast.success("Budget updated");
    } catch {
      toast.error("Update budget failed");
    }
  };

  const deleteBudget = async (id) => {
    try {
      await axios.delete(`/api/budgets/${id}`);
      await getBudgets();
      toast.success("Budget deleted");
    } catch {
      toast.error("Delete budget failed");
    }
  };

  const getBudgetUsage = async () => {
    try {
      const { data } = await axios.get("/api/budgets/status");
      setBudgetUsage(data || []);
      return data || [];
    } catch {
      return null;
    }
  };

  
  useEffect(() => {
    loadUser();
  }, [loadUser]);

  
  useEffect(() => {
    const fetchData = async () => {
      
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        await Promise.all([
          getBudgets(),
          fetchMonthlySummary(),
          fetchSummary(),
          getBudgetUsage(),
          getTransactions(),
        ]);
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) fetchData();
  }, [user, authLoading]);

  return (
    <AppContext.Provider
      value={{
        // auth
        user,
        setUser,
        authLoading,
        register,
        login,
        logout,

        // navigation
        navigate,

        // ui/data
        loading,
        search,
        setSearch,

        // dashboard stats
        statistic,
        yearData,

        // transactions
        transactions,
        addTransaction,
        getTransactions,
        deleteTransaction,

        // budgets
        budgets,
        expenseCategory,
        addBudget,
        getBudgets,
        updateBudget,
        deleteBudget,
        budgetUsage,
        getBudgetUsage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;
export const useAppContext = () => useContext(AppContext);
