import React, { useState } from "react";
import { CalendarDays, Trash2 } from "lucide-react";
import { formatDateTime, formatMoney } from "../utils/formatters";

function TransactionCard({ item, onDelete }) {
  const isExpense = (item?.type || "").toLowerCase() === "expense";
  const amount = formatMoney(item?.amount);
  const [busy, setBusy] = useState(false);

  const badgeBase =
    "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold border";
  const typeBadge = isExpense
    ? "bg-rose-50 text-rose-700 border-rose-200"
    : "bg-emerald-50 text-emerald-700 border-emerald-200";

  const categoryBadge = "bg-slate-50 text-slate-700 border-slate-200";

  return (
    <div className="group rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur px-4 py-4 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between gap-4">
        {/* Left */}
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="truncate font-semibold text-slate-900">
              {item?.description || "—"}
            </h4>
            <span className={`${badgeBase} ${categoryBadge}`}>
              {item?.category || "General"}
            </span>
            <span className={`${badgeBase} ${typeBadge}`}>
              {isExpense ? "Expense" : "Income"}
            </span>
          </div>

          <div className="mt-2 flex items-center text-sm text-slate-500">
            <CalendarDays size={16} className="mr-2 text-slate-400" />
            {formatDateTime(item?.date)}
          </div>
        </div>

        {/* Right */}
        <div className="flex items-start gap-3">
          <div className="text-right">
            <p className={`text-xl font-bold ${isExpense ? "text-rose-600" : "text-emerald-600"}`}>
              {isExpense ? "-" : "+"} {amount}
            </p>
          </div>

          {typeof onDelete === "function" && (
            <button
              type="button"
              disabled={busy}
              onClick={async () => {
                const ok = window.confirm("Delete this transaction?");
                if (!ok) return;
                try {
                  setBusy(true);
                  await onDelete(item?._id);
                } finally {
                  setBusy(false);
                }
              }}
              className="opacity-0 group-hover:opacity-100 transition inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200"
              title="Delete"
            >
              <Trash2 size={18} className="text-slate-600" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TransactionCard;
