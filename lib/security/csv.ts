const spreadsheetFormulaPrefix = /^[\s\u0000-\u001f]*[=+\-@]/;

/**
 * Quote a CSV cell and neutralize values that spreadsheet applications could
 * interpret as formulas. This is required even for quoted CSV cells.
 */
export function escapeCsvCell(value: string | number) {
  const text = String(value).replace(/\r\n?/g, "\n");
  const safeText = spreadsheetFormulaPrefix.test(text) ? `'${text}` : text;
  return `"${safeText.replaceAll('"', '""')}"`;
}

export function createCsv(rows: ReadonlyArray<ReadonlyArray<string | number>>, lineEnding = "\r\n") {
  return rows.map((row) => row.map(escapeCsvCell).join(",")).join(lineEnding);
}
