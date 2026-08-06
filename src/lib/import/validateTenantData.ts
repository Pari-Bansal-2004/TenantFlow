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

    if (!row["Tenant Name"]) {
      rowErrors.push("Tenant Name is required");
    }

    if (!row["Username"]) {
      rowErrors.push("Username is required");
    }

    if (!row["Password"]) {
      rowErrors.push("Password is required");
    }

    if (!row["Provider Name"]) {
      rowErrors.push("Provider Name is required");
    }

    if (rowErrors.length > 0) {
      errors.push(
        `Row ${rowNumber}: ${rowErrors.join(", ")}`
      );
      return;
    }
    const username = String(row["Username"] ?? "")
  .trim()
  .toLowerCase();
    if(Usernames.has(username)){
        errors.push(`Row ${rowNumber}: Duplicate Username "${row["Username"]}" Found in uploaded file.`);
        return;
    }
    Usernames.add(username);

    validData.push(row);
  });

  return {
    validData,
    errors,
  };
}