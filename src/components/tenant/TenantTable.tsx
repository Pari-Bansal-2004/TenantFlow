import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Eye, Pencil, Trash2 } from "lucide-react";

import TenantStatusBadge from "./TenantStatusBadge";
import Link from "next/link";
import DeleteTenantDialog from "./DeleteTenantDialog";

interface TenantTableProps {
  tenants: any[];
}
export default function TenantTable({ tenants }: TenantTableProps) {
  return (
    <div className="rounded-xl border bg-white p-6">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tenant Name</TableHead>
            <TableHead>Provider</TableHead>
            <TableHead>Assigned User</TableHead>
            <TableHead>Expiry Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {tenants.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="py-10 text-center text-slate-500">
                No tenants found.
              </TableCell>
            </TableRow>
          )}
          {tenants.map((tenant) => (
            <TableRow key={tenant.id}>
              <TableCell className="font-medium">
                {tenant.tenantName}
              </TableCell>

              <TableCell>{tenant.provider?.providerName || "-"}</TableCell>

              <TableCell>{tenant.assignedUser}</TableCell>

              <TableCell>{tenant.tenantExpiredDate ? new Date(tenant.tenantExpiredDate).toLocaleDateString() : "-"}</TableCell>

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

              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Link href={`/tenants/${tenant.id}`}>
                    <Button size="icon" variant="outline">
                      <Eye size={16} />
                    </Button>
                  </Link>

                  <Link href={`/tenants/${tenant.id}/edit`}>
                    <Button size="icon" variant="outline">
                      <Pencil size={16} />
                    </Button>
                  </Link>

                  <DeleteTenantDialog tenantId={tenant.id} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
