import TenantForm from "@/components/tenant/TenantForm";


export default function EditTenantPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Edit Tenant
        </h1>

        <p className="text-slate-500">
          Update tenant information.
        </p>
      </div>

      <TenantForm isEdit defaultValues={{
         tenantName: "XYZ Corp",
    username: "xyzadmin",
    password: "password456",
    tenantDomain: "xyzcorp.com",
    providerName: "Microsoft",
    assignedUser: "Ram",
    tenantBuyDate: "2023-01-15",
    tenantExpiredDate: "2026-07-15",
    renewDate: "2026-06-15",
    isMailinTenant: true,
    isTenantCancelled: true,
    isTenantBurned: false,
      }}/>
    </div>
  );
}