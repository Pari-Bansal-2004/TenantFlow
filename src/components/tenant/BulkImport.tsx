"use client";
import { FileSpreadsheet, Loader2, Upload, X } from "lucide-react";
import { useState, useRef } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { parseExcel } from "@/lib/import/parseExcel";
import { validateTenantData } from "@/lib/import/validateTenantData";
import { bulkImportTenants, validateProviders, validateUsernames } from "@/actions/import-tenants.actions";
import { useRouter } from "next/navigation";

export default function BulkImport(){
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    return(
        <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
                <FileSpreadsheet className="text-blue-600"/>
                <div>
                    <h2 className="text-lg font-semibold">
                        Bulk Import Tenants
                    </h2>
                    <a
  href="/sample-tenants.csv"
  download
  className="mb-4 mt-4 flex w-full items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100"
>
  <FileSpreadsheet className="mr-2 h-4 w-4" />
  Download Sample Template
</a>
                    <p className="text-sm text-slate-500">
                        Upload a CSV or Excel file to import multiple tenants.
                    </p>
                </div>
            </div>

            <div>
                <Input
                ref={fileInputRef}
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                />

                {file && (
  <div className="flex items-center justify-between rounded-md bg-slate-100 p-3 text-sm">
    <div>
      <span className="text-slate-500">Selected File:</span>
      <span className="ml-2 font-medium">{file.name}</span>
    </div>

    <button
      type="button"
      onClick={() => {
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }}
      className="rounded-full p-1 text-red-500 hover:bg-red-100"
    >
      <X size={16} />
    </button>
  </div>
)}

                <Button disabled={loading || !file} className="w-full" onClick={async () => {
                  if(!file) return;
                  setLoading(true);
                  try{
                    const data = await parseExcel(file);
                  const {validData, errors} = validateTenantData(data || []);
                  if(errors.length > 0){
                    alert(errors.join("\n"));
                    return;
                  }
                  const usernames = validData.map((row) =>
  String(row["Username"] ?? "")
    .trim()
    .toLowerCase()
);
                  const existingUsernames = await validateUsernames(usernames);
                  if(existingUsernames.length > 0){
                    alert(`These usernames already exist:\n\n${existingUsernames.join("\n")}`);
                    return;
                  }
                  console.log(validData);
                  const providerNames = [...new Set(validData.map((row) => String(row["Provider Name"]).trim()
                )
              ),
            ];
            const providers = await validateProviders(providerNames);
            const providerMap = new Map(
              providers.map((provider) => [provider.providerName.toLowerCase(), provider.id,])
            );

            const providerErrors: string[] = [];
            validData.forEach((row,index)=> {
              const providerName = String(
                row["Provider Name"])
                .trim()
                .toLowerCase();
                if(!providerMap.has(providerName)){
                  providerErrors.push(`Row ${index +2}: Provider "${row["Provider Name"]}" not found.`);
                }
            });
            if(providerErrors.length > 0){
              alert(providerErrors.join("\n"));
              return;
            }

            const importData = await Promise.all(
    validData.map(async (row) => {
        const providerId = providerMap.get(
  String(row["Provider Name"]).trim().toLowerCase()
)!;
        return{
            tenantName: String(row["Tenant Name"]).trim(),
            username: String(row["Username"]).trim(),
            password: String(row["Password"]).trim(),
            providerId,
            tenantDomain: row["Tenant Domain"] || null,
            assignedUser: row["Assigned User"] || null,
            tenantBuyDate: row["Buy Date"] ? new Date(row["Buy Date"]) : null,
            tenantExpiredDate: row["Expiry Date"] ? new Date(row["Expiry Date"]) : null,
            renewDate: row["Renew Date"] ? new Date(row["Renew Date"]) : null,
            isMailinTenant: String(row["Is Mailin Tenant"]).toLowerCase() === "yes",
            isTenantCancelled: String(row["Is Tenant Cancelled"]).toLowerCase() === "yes",
            isTenantBurned: String(row["Is Tenant Burned"]).toLowerCase() === "yes",
        }
    })
)
const result = await bulkImportTenants(importData);
if(result.success){
  alert(
  `
  🎉 Bulk Import Sucessfully
  ✅ Imported :${result.imported}
  ❌ Failed :${result.failed}`

);
setFile(null);
if(fileInputRef.current){
  fileInputRef.current.value = "";
}
router.refresh();
}
else{
  alert(result.message);
}

                  }
                  finally{
                    setLoading(false);
                  }
                  
                  
                }}>
                    <Upload className="w-4 h-4 mr-2"/>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                        Importing...
                      </>
                    ):(
                      "Import File"
                    )}
                </Button>
            </div>
        </div>
    );
}