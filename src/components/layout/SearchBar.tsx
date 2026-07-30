"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { globalSearch } from "@/actions/search.actions";
import { useRouter } from "next/navigation";

type SearchResults = Awaited<ReturnType<typeof globalSearch>>;

export default function SearchBar() {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResults>({
  tenants: [],
  providers: [],
  admins: [],
});
    useEffect(()=>{
        const timer = setTimeout(async () => {
            if(!query.trim()){
                setResults({
                    tenants: [],
                    providers: [],
                    admins: [],
                });
                return;
            }
            const data = await globalSearch(query);
            setResults(data);
            console.log(data);
        },300);
        return() => clearTimeout(timer);
    },[query]);
  return (
    <div className="relative w-full max-w-md">
      <Search
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search tenants, providers, admins..."
        className="pl-10"
      />

      {query.trim() && (
  <div className="absolute mt-2 w-full rounded-lg border bg-white shadow-lg z-50 max-h-96 overflow-y-auto">

    {results.tenants.length > 0 && (
      <div className="border-b p-3">
        <p className="mb-2 text-xs font-semibold uppercase text-slate-500">
          Tenants
        </p>

        {results.tenants.map((tenant) => (
          <div
            key={tenant.id}
            onClick={() =>{ router.push("/tenants");
                setQuery("");
            }}
            className="cursor-pointer rounded-md p-2 hover:bg-slate-100"
          >
            <p className="font-medium">
              {tenant.tenantName}
            </p>

            <p className="text-xs text-slate-500">
              {tenant.username}
            </p>
          </div>
        ))}
      </div>
    )}

    {results.providers.length > 0 && (
      <div className="border-b p-3">
        <p className="mb-2 text-xs font-semibold uppercase text-slate-500">
          Providers
        </p>

        {results.providers.map((provider) => (
          <div
            key={provider.id}
            onClick={() =>{ router.push("/providers");
                setQuery("");
            }}
            className="cursor-pointer rounded-md p-2 hover:bg-slate-100"
          >
            {provider.providerName}
          </div>
        ))}
      </div>
    )}

    {results.admins.length > 0 && (
      <div className="p-3">
        <p className="mb-2 text-xs font-semibold uppercase text-slate-500">
          Admins
        </p>

        {results.admins.map((admin) => (
          <div
            key={admin.id}
            onClick={() =>{ router.push("/settings/admin");
                setQuery("");
            }}
            className="cursor-pointer rounded-md p-2 hover:bg-slate-100"
          >
            <p className="font-medium">
              {admin.name}
            </p>

            <p className="text-xs text-slate-500">
              {admin.username}
            </p>
          </div>
        ))}
      </div>
    )}

    {results.tenants.length === 0 &&
      results.providers.length === 0 &&
      results.admins.length === 0 && (
        <div className="p-4 text-center text-sm text-slate-500">
          No results found.
        </div>
      )}
  </div>
)}
    </div>
  );
}