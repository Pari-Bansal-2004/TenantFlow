import { tenants } from "@/constants/tenant-data";
import TenantStatusBadge from "./TenantStatusBadge";
import Link from "next/link";
import { Button } from "../ui/button";
export default function TenantDetails() {
  const tenant = tenants[0];

  return (
    <div className="rounded-xl border bg-white p-6">
      <h2 className="mb-6 text-2xl font-semibold">
        Tenant Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <div>
            <p className="text-sm text-gray-500">
                Tenant Name
            </p>

            <p className="font-medium">
                {tenant.tenantName}
            </p>
        </div>

        <div>
            <p className="text-sm text-gray-500">
                Username
            </p>

            <p className="font-medium">
                {tenant.username}
            </p>
        </div>

        <div>
            <p className="text-sm text-gray-500">
                Password
            </p>

            <p className="font-medium">
                {tenant.password}
            </p>
        </div>

        <div>
            <p className="text-sm text-gray-500">
                Tenant Domain
            </p>

            <p className="font-medium">
                {tenant.tenantDomain}
            </p>
        </div>

        <div>
            <p className="text-sm text-gray-500">
                Provider
            </p>

            <p className="font-medium">
                {tenant.providerName}
            </p>
        </div>

        <div>
            <p className="text-sm text-gray-500">
                Assigned User
            </p>

            <p className="font-medium">
                {tenant.assignedUser}
            </p>
        </div>

        <div>
            <p className="text-sm text-gray-500">
                Buy Date
            </p>

            <p className="font-medium">
                {tenant.tenantBuyDate}
            </p>
        </div>

        <div>
            <p className="text-sm text-gray-500">
                Expiry Date
            </p>

            <p className="font-medium">
                {tenant.tenantExpiredDate}
            </p>
        </div>

        <div>
            <p className="text-sm text-gray-500">
                Renew Date
            </p>

            <p className="font-medium">
                {tenant.renewDate}
            </p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">

  {tenant.isMailinTenant && (
    <TenantStatusBadge status="mailin" />
  )}

  {tenant.isTenantCancelled && (
    <TenantStatusBadge status="cancelled" />
  )}

  {tenant.isTenantBurned && (
    <TenantStatusBadge status="burned" />
  )}

  {!tenant.isTenantCancelled &&
    !tenant.isTenantBurned && (
      <TenantStatusBadge status="active" />
    )}

</div>

<div className="mt-8 flex justify-end gap-3">

  <Link href="/tenants">
  <Button variant="outline">
    Back
  </Button>
</Link>

  <Link href={`/tenants/${tenant.id}/edit`}>
  <Button>
    Edit Tenant
  </Button>
</Link>

</div>
    </div>
  );
}
