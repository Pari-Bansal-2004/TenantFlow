
import TenantStatusBadge from "./TenantStatusBadge";
import Link from "next/link";
import { Button } from "../ui/button";

interface TenantDetailsProps{
    tenant:{
        id:number;
        tenantName:string;
        username:string;
        password:string;
        tenantDomain:string | null;
        assignedUser:string | null;
        tenantBuyDate:Date | null;
        tenantExpiredDate:Date | null;
        renewDate:Date | null;
        isMailinTenant:boolean;
        isTenantCancelled:boolean;
        isTenantBurned:boolean;
        provider:{
            providerName:string;
        };
    };
}

export default function TenantDetails({tenant}:TenantDetailsProps) {

  return (
    <div className="rounded-xl border bg-white p-4 sm:p-6">
      <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl font-semibold">
        Tenant Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        <div>
            <p className="text-xs sm:text-sm text-gray-500">
                Tenant Name
            </p>

            <p className="font-medium text-sm sm:text-base break-words">
                {tenant.tenantName}
            </p>
        </div>

        <div>
            <p className="text-xs sm:text-sm text-gray-500">
                Username
            </p>

            <p className="font-medium text-sm sm:text-base break-words">
                {tenant.username}
            </p>
        </div>

        <div>
            <p className="text-xs sm:text-sm text-gray-500">
                Password
            </p>

            <p className="font-medium text-sm sm:text-base">
                ********
            </p>
        </div>

        <div>
            <p className="text-xs sm:text-sm text-gray-500">
                Tenant Domain
            </p>

            <p className="font-medium text-sm sm:text-base break-all">
                {tenant.tenantDomain || "-"}
            </p>
        </div>

        <div>
            <p className="text-xs sm:text-sm text-gray-500">
                Provider
            </p>

            <p className="font-medium text-sm sm:text-base break-words">
                {tenant.provider.providerName}
            </p>
        </div>

        <div>
            <p className="text-xs sm:text-sm text-gray-500">
                Assigned User
            </p>

            <p className="font-medium text-sm sm:text-base break-words">
                {tenant.assignedUser || "-"}
            </p>
        </div>

        <div>
            <p className="text-xs sm:text-sm text-gray-500">
                Buy Date
            </p>

            <p className="font-medium text-sm sm:text-base">
                {tenant.tenantBuyDate ? tenant.tenantBuyDate.toLocaleDateString() : "-"}
            </p>
        </div>

        <div>
            <p className="text-xs sm:text-sm text-gray-500">
                Expiry Date
            </p>

            <p className="font-medium text-sm sm:text-base">
                {tenant.tenantExpiredDate ? tenant.tenantExpiredDate.toLocaleDateString() : "-"}
            </p>
        </div>

        <div>
            <p className="text-xs sm:text-sm text-gray-500">
                Renew Date
            </p>

            <p className="font-medium text-sm sm:text-base">
                {tenant.renewDate ? tenant.renewDate.toLocaleDateString() : "-"}
            </p>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap mt-4 sm:mt-6">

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

<div className="mt-6 sm:mt-8 flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3">

  <Link href="/tenants" className="w-full sm:w-auto">
  <Button variant="outline" className="w-full sm:w-auto text-sm">
    Back
  </Button>
</Link>

  <Link href={`/tenants/${tenant.id}/edit`} className="w-full sm:w-auto">
  <Button className="w-full sm:w-auto text-sm">
    Edit Tenant
  </Button>
</Link>

</div>
    </div>
  );
}
