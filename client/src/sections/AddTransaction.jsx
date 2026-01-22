import React, { useState } from "react";
import { useAppContext } from "../contexts/AppProvider";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

function AddTransaction() {
  const { addTransaction, getBudgetUsage } = useAppContext();
  const { t } = useTranslation();

  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("Expense");
  const [loading, setLoading] = useState(false);

 
  const expenseTypes = [
    { value: "Food & Dining", label: t("categories.foodDining") },
    { value: "Transportation", label: t("categories.transportation") },
    { value: "Shopping", label: t("categories.shopping") },
    { value: "Entertainment", label: t("categories.entertainment") },
    { value: "Bills & Utilities", label: t("categories.billsUtilities") },
    { value: "Healthcare", label: t("categories.healthcare") },
    { value: "Travel", label: t("categories.travel") },
    { value: "Other", label: t("common.other") },
  ];

  const incomeTypes = [
    { value: "Salary", label: t("income.salary") },
    { value: "Freelance", label: t("income.freelance") },
    { value: "Investment", label: t("income.investment") },
    { value: "Business", label: t("income.business") },
    { value: "Gift", label: t("income.gift") },
    { value: "Other", label: t("common.other") },
  ];

  const handleSubmit = async () => {
    if (!category || !amount || !type) {
      toast.error(t("validation.selectTypeCategoryAndAmount"));
      return;
    }

    setLoading(true);

    try {
      await addTransaction({ category, amount, type, description });
      await getBudgetUsage();

      setCategory("");
      setAmount("");
      setDescription("");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const typeLabel = type === "Income" ? t("transactions.income") : t("transactions.expense");

  return (
    <div className="w-full">
      <div className="rounded-xl bg-white py-6 px-6 border border-gray-200">
        <h1 className="text-xl font-semibold mb-6">
          <span className="text-blue-500">+</span> {t("transactions.addTransactions")}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2.5">
              {t("transactions.type")}
            </label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="pl-3 py-2.5 border border-gray-300 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            >
              <option value="Expense">{t("transactions.expense")}</option>
              <option value="Income">{t("transactions.income")}</option>
            </select>
          </div>

          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2.5">
              {t("transactions.amount")}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-10 pr-3 py-2.5 border border-gray-300 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={loading}
              />
            </div>
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2.5">
              {t("transactions.category")}
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="pl-3 py-2.5 border border-gray-300 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            >
              <option value="">{t("transactions.selectCategory")}</option>
              {(type === "Expense" ? expenseTypes : incomeTypes).map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2.5">
              {t("transactions.description")}
            </label>
            <input
              type="text"
              placeholder={t("transactions.descriptionPlaceholder")}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="px-3 py-2.5 border border-gray-300 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full ${
                type === "Income" ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
              } text-white font-semibold py-2.5 rounded-xl transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {loading ? t("common.loading") : `+ ${t("transactions.add")} ${typeLabel}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddTransaction;
