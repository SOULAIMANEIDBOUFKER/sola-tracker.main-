import React, { useState } from "react";
import { SquarePen, X, Save } from "lucide-react";
import { useAppContext } from "../contexts/AppProvider";
import { formatMoney } from "../utils/formatters";

function BudgetCardDisplay({ item }) {
  const { updateBudget, deleteBudget, getBudgetUsage, getBudgets } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editedAmount, setEditedAmount] = useState(item?.amount ?? 0);
  const [busy, setBusy] = useState(false);

  const handleSave = async () => {
    try {
      setBusy(true);
      await updateBudget(item._id, { category: item.category, amount: editedAmount });
      await getBudgetUsage();
      setIsEditing(false);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    const ok = window.confirm("Delete this budget?");
    if (!ok) return;

    try {
      setBusy(true);
      await deleteBudget(item._id);
      await getBudgets();
      await getBudgetUsage();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur px-5 py-4 shadow-sm hover:shadow-md transition">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-slate-900">{item?.category}</p>
          <p className="text-sm text-slate-500">Monthly Budget</p>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3">
          {isEditing ? (
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
                $
              </span>
              <input
                type="number"
                value={editedAmount}
                onChange={(e) => setEditedAmount(e.target.value)}
                className="pl-10 pr-3 py-2.5 w-40 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={busy}
              />
            </div>
          ) : (
            <span className="text-lg font-bold text-slate-900">
              {formatMoney(item?.amount)}
            </span>
          )}

          <div className="flex gap-2">
            {isEditing ? (
              <button
                className="h-10 w-10 rounded-xl border border-slate-200 bg-emerald-50 hover:bg-emerald-100 transition flex items-center justify-center disabled:opacity-50"
                onClick={handleSave}
                disabled={busy}
                title="Save"
              >
                <Save size={18} className="text-emerald-700" />
              </button>
            ) : (
              <button
                className="h-10 w-10 rounded-xl border border-slate-200 bg-blue-50 hover:bg-blue-100 transition flex items-center justify-center disabled:opacity-50"
                onClick={() => setIsEditing(true)}
                disabled={busy}
                title="Edit"
              >
                <SquarePen size={18} className="text-blue-700" />
              </button>
            )}

            <button
              className="h-10 w-10 rounded-xl border border-slate-200 bg-rose-50 hover:bg-rose-100 transition flex items-center justify-center disabled:opacity-50"
              onClick={handleDelete}
              disabled={busy}
              title="Delete"
            >
              <X size={18} className="text-rose-700" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BudgetCardDisplay;
