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

interface ProviderFiltersProps{
  search: string;
  setSearch:(value: string)=>void;
  status: string;
  setStatus:(value: string)=>void;
}

export default function ProviderFilters({search,setSearch,status,setStatus}:ProviderFiltersProps) {
  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white shadow-sm p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-4">
        <Filter size={16} className="text-slate-500" />
        <p className="text-sm font-semibold text-slate-700">Filters</p>
      </div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center">

        <div className="relative flex-1 md:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <Input
            placeholder="Search by provider name..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            className="pl-9 bg-slate-50 border-slate-200 focus:bg-white text-sm"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 ml-auto w-full md:w-auto">
          <Select value={status} onValueChange={(value) => setStatus(value ?? "all")}>
            <SelectTrigger className="w-full md:w-40 bg-slate-50 border-slate-200 text-sm">
              <SelectValue placeholder="All Status">
                {(state) => {
                  const val = state.value ?? "all";
                  const label: Record<string, string> = {
                    all: "All Status",
                    active: "Active",
                    inactive: "Inactive",
                  };
                  return label[val as string] ?? (val as string);
                }}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}