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
    <div className="rounded-xl border bg-white p-6">
      <h2 className="mb-4 text-xl font-semibold">
        Recent Tenants
      </h2>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tenant</TableHead>
            <TableHead>Provider</TableHead>
            <TableHead>Assigned User</TableHead>
            <TableHead>Expiry</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {recentTenants.map((tenant) => (
            <TableRow key={tenant.id}>
              <TableCell>{tenant.tenantName}</TableCell>

              <TableCell>
                {tenant.provider.providerName}
              </TableCell>

              <TableCell>
                {tenant.assignedUser || "-"}
              </TableCell>

              <TableCell>
                {tenant.tenantExpiredDate
                  ? tenant.tenantExpiredDate.toLocaleDateString()
                  : "-"}
              </TableCell>

              <TableCell>
                <div className="flex flex-wrap gap-2">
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
                className="py-8 text-center text-slate-500"
              >
                No tenants found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}