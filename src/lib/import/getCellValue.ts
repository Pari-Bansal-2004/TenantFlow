export function getCellValue(
  row: Record<string, any>,
  columnName: string
): any {
  const target = columnName.trim().toLowerCase();
  const key = Object.keys(row).find(
    (k) => k.trim().toLowerCase() === target
  );
  return key ? row[key] : undefined;
}
