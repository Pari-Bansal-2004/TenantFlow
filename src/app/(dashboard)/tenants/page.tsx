"use client";
import TenantFilters from "@/components/tenant/TenantFilters";
import TenantPagination from "@/components/tenant/TenantPagination";
import TenantTable from "@/components/tenant/TenantTable";
import { Button } from "@/components/ui/button";
import { tenants } from "@/constants/tenant-data";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function TenantsPage() {
  const [search, setSearch] = useState("");
  const [provider, setProvider] = useState("All Providers");
  const [status, setStatus] = useState("All Status");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredTenants = tenants.filter((tenant) => {
    const matchesSearch = tenant.tenantName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesProvider =
      provider === "All Providers" ||
      tenant.providerName === provider;

    let tenantStatus = "Active";

    if (tenant.isTenantCancelled) {
      tenantStatus = "Cancelled";
    } else if (tenant.isTenantBurned) {
      tenantStatus = "Burned";
    } else if (tenant.isMailinTenant) {
      tenantStatus = "Mailin";
    }

    const matchesStatus =
      status === "All Status" ||
      tenantStatus === status;

    return matchesSearch && matchesProvider && matchesStatus;
  });
  const totalPages= Math.ceil(filteredTenants.length / itemsPerPage);
  const paginatedTenants = filteredTenants.slice((currentPage-1)* itemsPerPage, currentPage+ itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, provider, status]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Tenant Management
          </h1>
          <p className="text-slate-500">
            Manage all tenant records
          </p>
        </div>

        <Link href="/tenants/new">
          <Button>
            + Add Tenant
          </Button>
        </Link>
      </div>

      <TenantFilters
        search={search}
        setSearch={setSearch}
        provider={provider}
        setProvider={setProvider}
        status={status}
        setStatus={setStatus}
      />

      <TenantPagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} totalItems={filteredTenants.length} itemsPerPage={itemsPerPage} />

      <TenantTable tenants={paginatedTenants} />
    </div>
  );
}