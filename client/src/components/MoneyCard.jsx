import React from "react";
import { formatMoney, formatPercent } from "../utils/formatters";

function MoneyCard({
  title,
  icon,
  amount = 0,
  style = "",
  textColor = "",
  isPrice = true,
}) {
  const value = isPrice ? formatMoney(amount) : formatPercent(amount);

  return (
    <div className="w-full rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur px-5 py-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            {title}
          </p>
          <p className={`mt-2 text-2xl font-bold ${textColor || "text-slate-900"}`}>
            {value}
          </p>
        </div>

        <div
          className={`h-10 w-10 rounded-xl flex items-center justify-center border border-slate-200 bg-slate-50 ${style}`}
          aria-hidden="true"
        >
          <span className="text-lg">{icon}</span>
        </div>
      </div>

      <div className="mt-4 h-1 w-full rounded-full bg-slate-100 overflow-hidden">
        <div className="h-full w-1/3 bg-slate-900/10" />
      </div>
    </div>
  );
}

export default MoneyCard;
