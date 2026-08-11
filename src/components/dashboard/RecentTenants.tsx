import { prisma } from "@/lib/prisma";
import TenantStatusBadge from "../tenant/TenantStatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function RecentTenants() {
  const recentTenants = await prisma.tenant.findMany({
    take: 5,
    orderBy: {
      createdAt: "desc",
    },
    include: {
      provider: true,
    },
  });

  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-slate-100">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-slate-900">
            Recent Tenants
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Latest tenant additions</p>
        </div>
        <Link href="/tenants" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors px-3 py-2 rounded-lg hover:bg-slate-50 self-start sm:self-auto">
          View all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="overflow-x-auto">
        <div className="px-4 sm:px-6 py-4 min-w-[640px]">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-none">
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider">Tenant</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider">Provider</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider">Assigned User</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider">Expiry</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider">Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {recentTenants.map((tenant) => (
                <TableRow key={tenant.id} className="border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <TableCell className="font-medium text-slate-900 text-sm">{tenant.tenantName}</TableCell>

                  <TableCell className="text-slate-700 text-sm">
                    {tenant.provider?.providerName || "-"}
                  </TableCell>

                  <TableCell className="text-slate-600 text-sm">
                    {tenant.assignedUser || "-"}
                  </TableCell>

                  <TableCell className="text-slate-600 text-sm">
                    {tenant.tenantExpiredDate
                      ? tenant.tenantExpiredDate.toLocaleDateString()
                      : "-"}
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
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
                  </TableCell>
                </TableRow>
              ))}

              {recentTenants.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="py-10 text-center text-slate-500"
                  >
                    No tenants found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}