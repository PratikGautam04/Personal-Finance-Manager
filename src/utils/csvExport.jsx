export function exportCSV(filename, rows) {
  if (!rows || rows.length === 0) return;

  const headers = Object.keys(rows[0]).join(",");

  const csvData = [
    headers,
    ...rows.map(row =>
      Object.values(row).join(",")
    )
  ].join("\n");

  const blob = new Blob([csvData], {
    type: "text/csv"
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}
