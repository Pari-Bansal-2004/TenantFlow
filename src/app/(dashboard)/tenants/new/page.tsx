import BulkImport from "@/components/tenant/BulkImport";
import TenantForm from "@/components/tenant/TenantForm";
import { prisma } from "@/lib/prisma";


export default async function NewTenantPage() {
  const providers = await prisma.provider.findMany({
    where:{
      isActive:true,
    },
    orderBy:{
      providerName:"asc",
    },
  });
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
      <BulkImport />

      <div className="my-6 text-center text-sm text-slate-400">
        OR
      </div>
      <TenantForm providers={providers} />
    </div>
  );
}