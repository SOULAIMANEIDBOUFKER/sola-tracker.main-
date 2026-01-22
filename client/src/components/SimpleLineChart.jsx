import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import EmptyState from "./EmptyState";
import { TrendingUp } from "lucide-react";
import { useTranslation } from "react-i18next";

function IncomeExpenseChart({ data }) {
  const safeData = Array.isArray(data) ? data : [];
  const { t } = useTranslation();

  if (safeData.length === 0) {
    return (
      <EmptyState
        icon={TrendingUp}
        title={t("common.noDataTitle")}
        description={t("dashboard.noYearData")}
      />
    );
  }

  return (
    <div className="w-full h-[340px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={safeData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line strokeWidth={3} type="monotone" dataKey="income" stroke="#4CAF50" activeDot={{ r: 8 }} />
          <Line strokeWidth={3} type="monotone" dataKey="expense" stroke="#F44336" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default IncomeExpenseChart;
