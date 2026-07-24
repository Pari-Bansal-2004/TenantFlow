"use client";

import { useEffect, useMemo, useState } from "react";

import ProviderFilters from "@/components/providers/ProviderFilters";
import ProviderPagination from "@/components/providers/ProviderPagination";
import ProviderTable from "@/components/providers/ProviderTable";

interface Provider {
  id: number;
  providerName: string;
  website: string | null;
  description: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface Props {
  providers: Provider[];
}

export default function ProvidersClient({ providers }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProviders = useMemo(() => {
    return providers.filter((provider) => {
      const matchesSearch = provider.providerName
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        status === "all"
          ? true
          : status === "active"
          ? provider.isActive
          : !provider.isActive;

      return matchesSearch && matchesStatus;
    });
  }, [providers, search, status]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, status]);

  const itemsPerPage = 5;

  const totalPages = Math.ceil(
    filteredProviders.length / itemsPerPage
  );

  const paginatedProviders = filteredProviders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">

      <ProviderFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      <ProviderPagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        totalItems={filteredProviders.length}
        itemsPerPage={itemsPerPage}
      />

      <ProviderTable providers={paginatedProviders} />

    </div>
  );
}