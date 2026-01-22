import React from "react";
import { PlusCircle, Inbox } from "lucide-react";

export default function EmptyState({
  title = "No data yet",
  description = "Start by adding your first transaction.",
  actionLabel = "Add Transaction",
  onAction,
  icon,
}) {
  const Icon = icon || Inbox;

  return (
    <div className="w-full rounded-xl border border-dashed border-gray-300 bg-white p-8 flex flex-col items-center text-center">
      <div className="size-14 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center mb-4">
        <Icon className="text-gray-600" size={26} />
      </div>

      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600 mt-1 max-w-md">{description}</p>

      {onAction && (
        <button
          onClick={onAction}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          type="button"
        >
          <PlusCircle size={18} />
          {actionLabel}
        </button>
      )}
    </div>
  );
}
