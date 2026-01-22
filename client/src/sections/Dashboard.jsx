import React from "react";
import { PlusCircle, TrendingUp, PieChart as PieIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import MoneyCard from "../components/MoneyCard";
import SimpleLineChart from "../components/SimpleLineChart";
import PieChart from "../components/PieChart";
import EmptyState from "../components/EmptyState";
import { useAppContext } from "../contexts/AppProvider";

function Panel({ title, icon, children, subtitle }) {
  return (
    <section className="rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur shadow-sm">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-start gap-3">
          <div className="size-10 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center">
            {icon}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
            {subtitle ? <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p> : null}
          </div>
        </div>
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function Dashboard() {
  const { statistic, yearData, navigate } = useAppContext();
  const { t } = useTranslation();

  const safeStat = statistic || {
    balance: 0,
    income: 0,
    expense: 0,
    savingRate: 0,
    categoryBreakdown: [],
  };

  const hasAnyData =
    (Array.isArray(yearData) && yearData.length > 0) ||
    (Array.isArray(safeStat?.categoryBreakdown) && safeStat.categoryBreakdown.length > 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start sm:items-center justify-between gap-4 flex-col sm:flex-row">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t("dashboard.title")}</h1>
          <p className="mt-1 text-sm text-slate-600">{t("dashboard.subtitle")}</p>
        </div>

        <button
          onClick={() => navigate("/add-transactions")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl
          bg-slate-900 text-white font-semibold shadow-sm hover:bg-slate-800 transition"
          type="button"
        >
          <PlusCircle size={18} />
          {t("dashboard.addFirstTransaction")}
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="grid xl:grid-cols-2 grid-cols-1 gap-4">
          <MoneyCard
            title={t("dashboard.totalBalance")}
            amount={safeStat.balance}
            icon={"$"}
            style={"text-emerald-700"}
            textColor={safeStat.balance >= 0 ? "text-emerald-600" : "text-rose-600"}
          />
          <MoneyCard
            title={t("dashboard.monthlyIncome")}
            amount={safeStat.income}
            icon={"+"}
            style={"text-blue-700"}
            textColor="text-slate-900"
          />
        </div>

        <div className="grid xl:grid-cols-2 grid-cols-1 gap-4">
          <MoneyCard
            title={t("dashboard.monthlyExpenses")}
            amount={safeStat.expense}
            icon={"-"}
            style={"text-rose-700"}
            textColor="text-rose-600"
          />
          <MoneyCard
            title={t("dashboard.savingsRate")}
            isPrice={false}
            amount={safeStat.savingRate}
            textColor={safeStat.savingRate >= 0 ? "text-emerald-600" : "text-rose-600"}
            icon={"%"}
            style={"text-slate-900"}
          />
        </div>
      </div>

      {/* No Data */}
      {!hasAnyData ? (
        <EmptyState
          title={t("dashboard.emptyTitle")}
          description={t("dashboard.emptyDesc")}
          action={
            <button
              type="button"
              onClick={() => navigate("/add-transactions")}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl
              bg-slate-900 text-white font-semibold shadow-sm hover:bg-slate-800 transition"
            >
              <PlusCircle size={18} />
              {t("dashboard.addFirstTransaction")}
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <Panel
            title={t("dashboard.incomeVsExpenses")}
            subtitle={t("dashboard.insightsSubtitle") || "Monthly overview"}
            icon={<TrendingUp size={18} className="text-slate-700" />}
          >
            <SimpleLineChart data={yearData} />
          </Panel>

          <Panel
            title={t("budgets.expenseCategoriesTitle")}
            subtitle={t("dashboard.categoriesSubtitle") || "Distribution by category"}
            icon={<PieIcon size={18} className="text-slate-700" />}
          >
            <PieChart data={safeStat?.categoryBreakdown} />
          </Panel>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
