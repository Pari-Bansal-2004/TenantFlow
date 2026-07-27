import Link from "next/link";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import TenantsClient from "@/components/tenant/TenantsClient";

export default async function TenantsPage() {
  const tenants = await prisma.tenant.findMany({
    include: {
      provider: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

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

      <TenantsClient tenants={tenants} />
    </div>
  );
}