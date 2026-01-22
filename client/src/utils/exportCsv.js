export function exportTransactionsToCSV(rows, filename = "transactions.csv") {
  const safeRows = Array.isArray(rows) ? rows : [];
  if (safeRows.length === 0) return;

  const headers = ["date", "type", "category", "amount", "description"];

  const escape = (value) => {
    const str = value === null || value === undefined ? "" : String(value);
    // escape quotes
    const escaped = str.replace(/"/g, '""');
    // wrap with quotes if needed
    if (/[",\n]/.test(escaped)) return `"${escaped}"`;
    return escaped;
  };

  const lines = [
    headers.join(","),
    ...safeRows.map((r) =>
      headers
        .map((h) => escape(r?.[h]))
        .join(",")
    ),
  ];

  const csv = "\uFEFF" + lines.join("\n"); // BOM for Excel
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
