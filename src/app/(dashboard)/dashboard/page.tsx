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
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            Welcome back, here&apos;s what &apos;s happening with your tenants today.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Last updated: {new Date().toLocaleString()}
        </div>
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