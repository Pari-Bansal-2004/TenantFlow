"use client";

import { Input } from "@/components/ui/input";

interface ProviderFiltersProps{
  search: string;
  setSearch:(value: string)=>void;
  status: string;
  setStatus:(value: string)=>void;
}

export default function ProviderFilters({search,setSearch,status,setStatus}:ProviderFiltersProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

      <Input
        placeholder="Search provider..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className="md:w-80"
      />

      <div className="flex gap-3">

        <select value={status} onChange={(e)=>setStatus(e.target.value)} className="rounded-md border px-3 py-2 text-sm">
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

      </div>
    </div>
  );
}