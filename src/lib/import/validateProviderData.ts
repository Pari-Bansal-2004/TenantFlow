import { getCellValue } from "./getCellValue";

interface ValidationResult {
  validData: any[];
  errors: string[];
}

export function validateProviderData(
  data: any[]
): ValidationResult {
  const validData: any[] = [];
  const errors: string[] = [];
  const providerNames = new Set<string>();

  data.forEach((row, index) => {
    const rowNumber = index + 2;
    const rowErrors: string[] = [];

    const providerName = String(
      getCellValue(row, "Provider Name") ?? ""
    ).trim();

    if (!providerName) {
      rowErrors.push("Provider Name is required");
    }

    if (rowErrors.length > 0) {
      errors.push(
        `Row ${rowNumber}: ${rowErrors.join(", ")}`
      );
      return;
    }

    const normalizedProviderName =
      providerName.toLowerCase();

    if (providerNames.has(normalizedProviderName)) {
      errors.push(
        `Row ${rowNumber}: Duplicate Provider Name "${providerName}" found in uploaded file.`
      );
      return;
    }

    providerNames.add(normalizedProviderName);

    validData.push(row);
  });

  return {
    validData,
    errors,
  };
}