import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import EmptyState from "./EmptyState";
import { PieChart as PieIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF"];

export default function ExpensePieChart({ data }) {
  const safeData = Array.isArray(data) ? data : [];
  const { t } = useTranslation();

  if (safeData.length === 0) {
    return (
      <EmptyState
        icon={PieIcon}
        title={t("common.noDataTitle")}
        description={t("dashboard.noCategoryData")}
      />
    );
  }

  return (
    <div className="w-full h-[340px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            dataKey="value"
            data={safeData}
            cx="50%"
            cy="50%"
            outerRadius={110}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          >
            {safeData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip formatter={(value) => `${Number(value).toFixed(2)}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
