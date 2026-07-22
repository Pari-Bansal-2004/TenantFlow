import TenantForm from "@/components/tenant/TenantForm";


export default function NewTenantPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Add Tenant
        </h1>

        <p className="text-slate-500">
          Create a new tenant.
        </p>
      </div>

      <TenantForm />
    </div>
  );
}