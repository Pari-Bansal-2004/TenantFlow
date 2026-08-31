import { getCellValue } from "./getCellValue";

interface ValidationResult {
  validData: any[];
  errors: string[];
}

export function validateTenantData(
  data: any[]
): ValidationResult {
  const validData: any[] = [];
  const errors: string[] = [];
  const Usernames = new Set<string>();

  data.forEach((row, index) => {
    const rowNumber = index + 2;

    const rowErrors: string[] = [];

    const tenantName = String(
      getCellValue(row, "Tenant Name") ?? ""
    ).trim();
    if (!tenantName) {
      rowErrors.push("Tenant Name is required");
    }

    const username = String(
      getCellValue(row, "Username") ?? ""
    ).trim();
    if (!username) {
      rowErrors.push("Username is required");
    }

    const password = String(
      getCellValue(row, "Password") ?? ""
    ).trim();
    if (!password) {
      rowErrors.push("Password is required");
    }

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

    const normalizedUsername = username.toLowerCase();
    if (Usernames.has(normalizedUsername)) {
      errors.push(
        `Row ${rowNumber}: Duplicate Username "${username}" Found in uploaded file.`
      );
      return;
    }
    Usernames.add(normalizedUsername);

    validData.push(row);
  });

  return {
    validData,
    errors,
  };
}