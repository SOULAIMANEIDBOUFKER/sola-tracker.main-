import React, { useMemo, useState, useEffect } from "react";
import { ArrowDownUp, Download, RotateCcw } from "lucide-react";
import { useAppContext } from "../contexts/AppProvider";
import TransactionCard from "../components/TransactionCard";
import EmptyState from "../components/EmptyState";
import { useTranslation } from "react-i18next";
import { exportTransactionsToCSV } from "../utils/exportCsv";

function TransactionHistory() {
  const { transactions, search, setSearch, deleteTransaction, getTransactions } = useAppContext();
  const { t } = useTranslation();

  const [typeFilter, setTypeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Date"); // Date | Amount
  const [dateFrom, setDateFrom] = useState(""); // yyyy-mm-dd
  const [dateTo, setDateTo] = useState("");     // yyyy-mm-dd

  const [page, setPage] = useState(1);
  const pageSize = 12;

  const categories = useMemo(() => {
    const arr = Array.isArray(transactions) ? transactions : [];
    const set = new Set();
    arr.forEach((tx) => tx?.category && set.add(tx.category));
    return ["All", ...Array.from(set).sort()];
  }, [transactions]);

  const filtered = useMemo(() => {
    let temp = Array.isArray(transactions) ? [...transactions] : [];

    if (typeFilter !== "All") {
      temp = temp.filter((tx) => (tx.type || "").toLowerCase() === typeFilter.toLowerCase());
    }

    if (categoryFilter !== "All") {
      temp = temp.filter((tx) => (tx.category || "") === categoryFilter);
    }

    if (search) {
      const q = search.toLowerCase();
      temp = temp.filter((tx) => (tx.description || "").toLowerCase().includes(q));
    }

    if (dateFrom) {
      const from = new Date(dateFrom);
      temp = temp.filter((tx) => {
        const d = new Date(tx.date);
        return !Number.isNaN(d.getTime()) && d >= from;
      });
    }

    if (dateTo) {
      const to = new Date(dateTo);
      to.setHours(23, 59, 59, 999);
      temp = temp.filter((tx) => {
        const d = new Date(tx.date);
        return !Number.isNaN(d.getTime()) && d <= to;
      });
    }

    if (sortBy === "Date") {
      temp.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === "Amount") {
      temp.sort((a, b) => Number(b.amount) - Number(a.amount));
    }

    return temp;
  }, [transactions, typeFilter, categoryFilter, search, dateFrom, dateTo, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const resetFilters = () => {
    setTypeFilter("All");
    setCategoryFilter("All");
    setSortBy("Date");
    setDateFrom("");
    setDateTo("");
    setSearch("");
    setPage(1);
  };

  const handleExport = () => {
    const filename = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;
    exportTransactionsToCSV(filtered, filename);
  };

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    await getTransactions();
  };

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {t("transactions.history")}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {t("transactions.results")}:{" "}
              <span className="font-semibold text-slate-900">{filtered.length}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white/80 hover:bg-white shadow-sm transition disabled:opacity-50"
              type="button"
            >
              <Download size={18} />
              {t("transactions.exportCsv")}
            </button>

            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white/80 hover:bg-white shadow-sm transition"
              type="button"
            >
              <RotateCcw size={18} />
              {t("transactions.reset")}
            </button>
          </div>
        </div>
      </div>

      {/* Filters Card */}
      <div className="rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur p-5 shadow-sm mb-8">
        <div className="flex items-center gap-2 text-slate-900 font-semibold">
          <ArrowDownUp size={18} className="text-blue-600" />
          {t("transactions.filter")}
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-3">
          <input
            type="text"
            placeholder={t("transactions.searchPlaceholder")}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="xl:col-span-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">{t("transactions.allTypes")}</option>
            <option value="Income">{t("transactions.income")}</option>
            <option value="Expense">{t("transactions.expense")}</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "All" ? t("transactions.allCategories") : c}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="xl:col-span-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Date">{t("transactions.sortDate")}</option>
            <option value="Amount">{t("transactions.sortAmount")}</option>
          </select>
        </div>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <EmptyState
          title={t("transactions.empty")}
          description={t("transactions.emptyHint")}
        />
      ) : (
        <div className="space-y-3">
          {paged.map((item) => (
            <TransactionCard key={item?._id} item={item} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {filtered.length > 0 && (
        <div className="mt-8 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm text-slate-600">
            {t("transactions.page")} <span className="font-semibold">{page}</span> / {totalPages}
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(1)}
              disabled={page === 1}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white/80 hover:bg-white transition disabled:opacity-50"
              type="button"
            >
              {t("transactions.first")}
            </button>
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white/80 hover:bg-white transition disabled:opacity-50"
              type="button"
            >
              {t("transactions.prev")}
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white/80 hover:bg-white transition disabled:opacity-50"
              type="button"
            >
              {t("transactions.next")}
            </button>
            <button
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white/80 hover:bg-white transition disabled:opacity-50"
              type="button"
            >
              {t("transactions.last")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionHistory;
