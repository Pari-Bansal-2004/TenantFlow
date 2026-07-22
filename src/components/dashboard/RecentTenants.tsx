import { tenants } from "@/constants/tenant-data";
import TenantStatusBadge from "../tenant/TenantStatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
 export default function RecentTenants() {
  const recentTenants = tenants.slice(0, 5);
  return (
    <div className="rounded-xl border bg-white p-6">
      <h2 className="mb-4 text-xl font-semibold">Recent Tenants</h2>
      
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
            {recentTenants.map((tenant)=>(
                <TableRow key={tenant.id}>
                    <TableCell>{tenant.tenantName}</TableCell>
                    <TableCell>{tenant.providerName || "-"}</TableCell>
                    <TableCell>{tenant.assignedUser}</TableCell>
                    <TableCell>{tenant.tenantExpiredDate || "-"}</TableCell>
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
        </TableBody>
      </Table>
    </div>
  );
}