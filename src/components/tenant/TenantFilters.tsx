"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter } from "lucide-react";

interface ProviderOption {
  id: number;
  providerName: string;
}

interface TenantFiltersProps{
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  provider: string;
  setStatus: React.Dispatch<React.SetStateAction<string>>;
  setProvider: React.Dispatch<React.SetStateAction<string>>;
  status: string;
  providerOptions: ProviderOption[];
}
export default function TenantFilters({ search, setSearch, provider, setStatus, setProvider, status, providerOptions }: TenantFiltersProps) {
  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white shadow-sm p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-4">
        <Filter size={16} className="text-slate-500" />
        <p className="text-sm font-semibold text-slate-700">Filters</p>
      </div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1 lg:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <Input
            placeholder="Search by tenant name, domain or user..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-slate-50 border-slate-200 focus:bg-white text-sm"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 ml-auto w-full lg:w-auto">
          <Select value={provider} onValueChange={(value) => setProvider(value ?? "all")}>
            <SelectTrigger className="w-full sm:w-48 bg-slate-50 border-slate-200 text-sm">
              <SelectValue placeholder="All Providers">
                {(state) =>
                  state.value === "all" || state.value == null
                    ? "All Providers"
                    : (state.value as string)
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Providers</SelectItem>
              {providerOptions.map((p) => (
                <SelectItem key={p.id} value={p.providerName}>
                  {p.providerName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={status} onValueChange={(value) => setStatus(value ?? "all")}>
            <SelectTrigger className="w-full sm:w-40 bg-slate-50 border-slate-200 text-sm">
              <SelectValue placeholder="All Status">
                {(state) => {
                  const val = state.value ?? "all";
                  const label: Record<string, string> = {
                    all: "All Status",
                    active: "Active",
                    mailin: "Mailin",
                    burned: "Burned",
                    cancelled: "Cancelled",
                  };
                  return label[val as string] ?? (val as string);
                }}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="mailin">Mailin</SelectItem>
              <SelectItem value="burned">Burned</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}