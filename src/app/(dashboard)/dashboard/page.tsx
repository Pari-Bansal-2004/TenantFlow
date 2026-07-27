import DashboardCards from "@/components/dashboard/DashboardCards";
import RecentTenants from "@/components/dashboard/RecentTenants";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const [
    totalProviders,
    totalTenants,
    activeTenants,
    mailinTenants,
    cancelledTenants,
    burnedTenants,
  ] = await Promise.all([
    prisma.provider.count(),

    prisma.tenant.count(),

    prisma.tenant.count({
      where: {
        isTenantCancelled: false,
        isTenantBurned: false,
      },
    }),

    prisma.tenant.count({
      where: {
        isMailinTenant: true,
      },
    }),

    prisma.tenant.count({
      where: {
        isTenantCancelled: true,
      },
    }),

    prisma.tenant.count({
      where: {
        isTenantBurned: true,
      },
    }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="mt-2 text-slate-800">
          Welcome to the Mailin Tenant Management System.
        </p>
      </div>

      <DashboardCards
        stats={{
          totalProviders,
          totalTenants,
          activeTenants,
          mailinTenants,
          cancelledTenants,
          burnedTenants,
        }}
      />

      <RecentTenants />
    </div>
  );
}