import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Eye, Pencil, Building2, CalendarDays } from "lucide-react";

import TenantStatusBadge from "./TenantStatusBadge";
import Link from "next/link";
import DeleteTenantDialog from "./DeleteTenantDialog";
import { Prisma } from "@/generated/prisma";
type Tenant = Prisma.TenantGetPayload<{
  include: {
    provider: true;
  };
}>; 

interface TenantTableProps {
  tenants: Tenant[];
}
export default function TenantTable({ tenants }: TenantTableProps) {
  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-slate-100">
        <h2 className="text-base sm:text-lg font-semibold text-slate-900">All Tenants</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          {tenants.length} tenant{tenants.length !== 1 ? "s" : ""} registered
        </p>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-none bg-slate-50/50">
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3">Tenant Name</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3">Provider</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3">Assigned User</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3">Expiry Date</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3">Status</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {tenants.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="py-14 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Building2 size={40} className="text-slate-300" />
                      <p className="text-slate-500 font-medium">No tenants found.</p>
                      <p className="text-slate-400 text-sm">Add your first tenant to get started.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
              {tenants.map((tenant) => (
                <TableRow key={tenant.id} className="border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center flex-shrink-0">
                        <Building2 size={16} className="text-blue-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 truncate">{tenant.tenantName}</p>
                        <p className="text-xs text-slate-500 truncate">
                          {tenant.username || "No username"}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium whitespace-nowrap">
                      {tenant.provider?.providerName || "-"}
                    </span>
                  </TableCell>

                  <TableCell className="py-4 text-slate-600 text-sm whitespace-nowrap">
                    {tenant.assignedUser || <span className="text-slate-400">-</span>}
                  </TableCell>

                  <TableCell className="py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm">
                      {tenant.tenantExpiredDate ? (
                        <>
                          <CalendarDays size={14} className="text-slate-400 flex-shrink-0" />
                          <span className="text-slate-700 font-medium">
                            {new Date(tenant.tenantExpiredDate).toLocaleDateString()}
                          </span>
                        </>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </div>
                  </TableCell>

                  <TableCell className="py-4">
                    <div className="flex flex-wrap gap-1.5">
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

                  <TableCell className="py-4">
                    <div className="flex justify-end gap-1.5">
                      <Link href={`/tenants/${tenant.id}`}>
                        <Button size="icon-sm" variant="ghost" className="text-slate-500 hover:text-blue-600 hover:bg-blue-50">
                          <Eye size={14} />
                        </Button>
                      </Link>

                      <Link href={`/tenants/${tenant.id}/edit`}>
                        <Button size="icon-sm" variant="ghost" className="text-slate-500 hover:text-amber-600 hover:bg-amber-50">
                          <Pencil size={14} />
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
      </div>
    </div>
  );
}
