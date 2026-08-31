"use client";

import {
  FileSpreadsheet,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { Input } from "../ui/input";
import { Button } from "../ui/button";

import { parseExcel } from "@/lib/import/parseExcel";
import { validateProviderData } from "@/lib/import/validateProviderData";
import { getCellValue } from "@/lib/import/getCellValue";

import {
  bulkImportProviders,
  validateProviderNames,
} from "@/actions/import-providers.actions";

export default function BulkProviderImport() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5 flex items-center gap-3">
        <FileSpreadsheet className="text-blue-600" />

        <div>
          <h2 className="text-lg font-semibold">
            Bulk Import Providers
          </h2>

          <p className="text-sm text-slate-500">
            Upload a CSV or Excel file to import multiple providers.
          </p>
        </div>
      </div>

      {/* Sample Template */}
      <a
        href="/sample-providers.csv"
        download
        className="mb-4 flex w-full items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-100"
      >
        <FileSpreadsheet className="mr-2 h-4 w-4" />
        Download Sample Template
      </a>

      {/* File Input */}
      <div>
        <Input
          ref={fileInputRef}
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={(e) =>
            setFile(e.target.files?.[0] || null)
          }
        />

        {/* Selected File */}
        {file && (
          <div className="mt-3 flex items-center justify-between rounded-md bg-slate-100 p-3 text-sm">
            <div>
              <span className="text-slate-500">
                Selected File:
              </span>

              <span className="ml-2 font-medium">
                {file.name}
              </span>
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

        {/* Import Button */}
        <Button
          disabled={loading || !file}
          className="mt-4 w-full"
          onClick={async () => {
            if (!file) return;

            setLoading(true);

            try {
              const data = await parseExcel(file);
              console.log("Parsed Data:", data);

              const {
                validData,
                errors,
              } = validateProviderData(data || []);
              console.log("First Row: ", data?.[0]);
              console.log("Keys:", Object.keys(data?.[0] || {}));

              if (errors.length > 0) {
                alert(errors.join("\n"));
                return;
              }

              const providerNames = validData.map(
                (row) =>
                  String(
                    getCellValue(row, "Provider Name") ??
                      ""
                  )
                    .trim()
                    .toLowerCase()
              );

              const existingProviders =
                await validateProviderNames(
                  providerNames
                );

              if (existingProviders.length > 0) {
                alert(
                  `These providers already exist:\n\n${existingProviders.join(
                    "\n"
                  )}`
                );

                return;
              }
              const importData = validData.map((row) => {
                const providerName = String(
                  getCellValue(row, "Provider Name") ?? ""
                ).trim();

                const website = String(
                  getCellValue(row, "Website") ?? ""
                ).trim();

                const description = String(
                  getCellValue(row, "Description") ?? ""
                ).trim();

                const activeValue = String(
                  getCellValue(row, "Is Active") ?? ""
                )
                  .trim()
                  .toLowerCase();

                const isActive =
                  activeValue === "yes" ||
                  activeValue === "true" ||
                  activeValue === "1";

                return {
                  providerName,
                  website: website || null,
                  description: description || null,
                  isActive,
                };
              });

console.log(
  "FINAL IMPORT JSON:",
  JSON.stringify(importData, null, 2)
);

              const result =
                await bulkImportProviders(
                  importData
                );

              if (result.success) {
                alert(
                  `🎉 Bulk Provider Import Completed

✅ Imported: ${result.imported}
❌ Failed: ${result.failed}`
                );

                // Clear file
                setFile(null);

                if (fileInputRef.current) {
                  fileInputRef.current.value = "";
                }

                // Refresh provider list
                router.refresh();
              } else {
                alert(result.message);
              }
            } catch (error) {
              console.error(
                "Provider Import Error:",
                error
              );

              alert(
                "Something went wrong while importing providers."
              );
            } finally {
              setLoading(false);
            }
          }}
        >
          <Upload className="mr-2 h-4 w-4" />

          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Importing...
            </>
          ) : (
            "Import File"
          )}
        </Button>
      </div>
    </div>
  );
}