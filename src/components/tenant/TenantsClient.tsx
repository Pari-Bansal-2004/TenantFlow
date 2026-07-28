"use client";

import { useEffect, useMemo, useState } from "react";

import TenantFilters from "./TenantFilters";
import TenantPagination from "./TenantPagination";
import TenantTable from "./TenantTable";
import { Prisma } from "@/generated/prisma";
type Tenant = Prisma.TenantGetPayload<{
  include: {
    provider: true;
  };
}>; 

interface ProviderOption {
  id: number;
  providerName: string;
}

interface TenantsClientProps {
  tenants: Tenant[];
  providers: ProviderOption[];
}

export default function TenantsClient({
  tenants,
  providers,
}: TenantsClientProps) {
  const [search, setSearch] = useState("");

  const [provider, setProvider] =
    useState("all");

  const [status, setStatus] =
    useState("all");

  const [currentPage, setCurrentPage] =
    useState(1);

  const itemsPerPage = 5;

  const filteredTenants = useMemo(() => {
    return tenants.filter((tenant) => {
      const matchesSearch =
        tenant.tenantName
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (tenant.tenantDomain?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
        (tenant.assignedUser?.toLowerCase().includes(search.toLowerCase()) ?? false);

      const matchesProvider =
        provider === "all" ||
        tenant.provider?.providerName?.toLowerCase() === provider.toLowerCase();

      const isActive = !tenant.isTenantCancelled && !tenant.isTenantBurned;

      const matchesStatus =
        status === "all" ||
        (status === "active" && isActive) ||
        (status === "mailin" && tenant.isMailinTenant) ||
        (status === "burned" && tenant.isTenantBurned) ||
        (status === "cancelled" && tenant.isTenantCancelled);

      return (
        matchesSearch &&
        matchesProvider &&
        matchesStatus
      );
    });
  }, [
    tenants,
    search,
    provider,
    status,
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, provider, status]);

  const totalPages = Math.ceil(
    filteredTenants.length /
      itemsPerPage
  );

  const paginatedTenants =
    filteredTenants.slice(
      (currentPage - 1) *
        itemsPerPage,
      currentPage * itemsPerPage
    );

  return (
    <>
      <TenantFilters
        search={search}
        setSearch={setSearch}
        provider={provider}
        setProvider={setProvider}
        status={status}
        setStatus={setStatus}
        providerOptions={providers}
      />

      <TenantPagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={
          setCurrentPage
        }
        totalItems={
          filteredTenants.length
        }
        itemsPerPage={itemsPerPage}
      />

      <TenantTable
        tenants={paginatedTenants}
      />
    </>
  );
}