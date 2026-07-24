"use client";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import ProviderFilters from "@/components/providers/ProviderFilters";
import ProviderPagination from "@/components/providers/ProviderPagination";
import ProviderTable from "@/components/providers/ProviderTable";
import { useEffect, useMemo, useState } from "react";
import { providers } from "@/constants/provider-data";


export default function ProvidersPage() {
  const [search,setSearch]=useState("");
  const [status, setStatus]=useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProviders = useMemo(()=> {
    return providers.filter((provider)=>{
      const matchesSearch = provider.providerName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = status === "all" ? true : status === "active" ? provider.isActive : !provider.isActive;
      return matchesSearch && matchesStatus;
    });
  },[search,status]);

  useEffect(()=>{
    setCurrentPage(1);
  },[search,status]);



  const itemsPerPage=5;
  const totalPages=Math.ceil(filteredProviders.length/itemsPerPage);
  const paginaatedProviders = filteredProviders.slice((currentPage-1)*itemsPerPage,currentPage*itemsPerPage);
  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Provider Management
          </h1>

          <p className="text-slate-500">
            Manage all providers
          </p>
        </div>

        <Link href="/providers/new">
          <Button>
            + Add Provider
          </Button>
        </Link>

      </div>

      <ProviderFilters search={search} setSearch={setSearch} status={status} setStatus={setStatus} />

      <ProviderPagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} totalItems={filteredProviders.length} itemsPerPage={itemsPerPage} />

      <ProviderTable providers={paginaatedProviders} />

    </div>
  );
}
