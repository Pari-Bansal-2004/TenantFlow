import TenantForm from "@/components/tenant/TenantForm";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface Props{
  params: Promise<{
    id: string;
  }>;
}
export default async function EditTenantPage({params}: Props) {
  const {id} = await params;
  const tenant = await prisma.tenant.findUnique({
    where: {
      id: Number(id),
    },
  });
  if(!tenant){
    notFound();
  }
  const providers = await prisma.provider.findMany({
    where:{
      isActive: true,
    },
    orderBy:{
      providerName: "asc",
    },
  });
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
        id: tenant.id,
         tenantName: tenant.tenantName,
    username: tenant.username,
    password: "",
    tenantDomain: tenant.tenantDomain ??"",
    providerId: tenant.providerId,
    assignedUser: tenant.assignedUser ??"",
    tenantBuyDate: tenant.tenantBuyDate ? tenant.tenantBuyDate.toISOString().split("T")[0] : "",
    tenantExpiredDate: tenant.tenantExpiredDate ? tenant.tenantExpiredDate.toISOString().split("T")[0] : "",
    renewDate: tenant.renewDate ? tenant.renewDate.toISOString().split("T")[0] : "",
    isMailinTenant: tenant.isMailinTenant,
    isTenantCancelled: tenant.isTenantCancelled,
    isTenantBurned: tenant.isTenantBurned,
      }}
      providers={providers}/>
    </div>
  );
}