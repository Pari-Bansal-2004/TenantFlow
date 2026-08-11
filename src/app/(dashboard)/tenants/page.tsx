import Link from "next/link";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import TenantsClient from "@/components/tenant/TenantsClient";
import { Plus} from "lucide-react";

export default async function TenantsPage() {
  const [tenants, providers] = await Promise.all([
    prisma.tenant.findMany({
      include: {
        provider: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    }),
    prisma.provider.findMany({
      select: {
        id: true,
        providerName: true,
      },
      orderBy: {
        providerName: "asc",
      },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Tenant Management
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            Manage all your tenant accounts, subscriptions and assignments
          </p>
        </div>

        <Link href="/tenants/new">
          <Button className="gap-2 shadow-sm text-sm">
            <Plus size={16} /> Add Tenant
          </Button>
        </Link>
      </div>

      <TenantsClient tenants={tenants} providers={providers} />
    </div>
  );
}