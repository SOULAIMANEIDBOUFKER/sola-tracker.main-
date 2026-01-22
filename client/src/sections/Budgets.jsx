import React from "react";
import BudgetCategoryItem from "../components/BudgetCategoryItem";
import { useAppContext } from "../contexts/AppProvider";
import MoneyCard from "../components/MoneyCard";
import { useTranslation } from "react-i18next";

function Budgets() {
  const { budgetUsage } = useAppContext();
  const { t } = useTranslation();

  const total = budgetUsage?.total || { totalBudget: 0, totalSpent: 0, remaining: 0 };
  const report = Array.isArray(budgetUsage?.report) ? budgetUsage.report : [];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <MoneyCard title={t("budgets.totalBudget")} amount={total.totalBudget} icon={"$"} style={"text-green-600"} />
        <MoneyCard title={t("budgets.totalSpent")} amount={total.totalSpent} icon={"-"} style={"text-red-600"} textColor="text-red-600" />
        <MoneyCard
          title={t("budgets.remaining")}
          textColor={total.totalSpent >= 0 ? "text-green-500" : "text-red-500"}
          amount={total.remaining}
          icon={"$"}
          style={"text-green-600"}
        />
      </div>

      <div className="my-12 grid grid-cols-1 gap-4">
        <h3 className="text-2xl font-semibold">{t("budgets.categoriesTitle")}</h3>

        {report.map((item, index) => (
          <BudgetCategoryItem key={index} item={item} />
        ))}
      </div>
    </>
  );
}

export default Budgets;
