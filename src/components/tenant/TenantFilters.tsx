"use client";

import { Input } from "@/components/ui/input";

interface TenantFiltersProps{
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  provider: string;
  setStatus: React.Dispatch<React.SetStateAction<string>>;
  setProvider: React.Dispatch<React.SetStateAction<string>>;
  status: string;
}
export default function TenantFilters({ search, setSearch, provider, setStatus, setProvider, status }: TenantFiltersProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

      <Input
        placeholder="Search tenant..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="md:w-80"
      />

      <div className="flex gap-3">

        <select value={provider} onChange={(e) => setProvider(e.target.value)} className="rounded-md border px-3 py-2 text-sm">
          <option>All Providers</option>
          <option>Google</option>
          <option>Microsoft</option>
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-md border px-3 py-2 text-sm">
          <option>All Status</option>
          <option>Active</option>
          <option>Mailin</option>
          <option>Burned</option>
          <option>Cancelled</option>
        </select>

      </div>

    </div>
  );
}