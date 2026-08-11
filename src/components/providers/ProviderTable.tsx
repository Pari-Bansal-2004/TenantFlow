import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Eye, Pencil, ExternalLink, Globe } from "lucide-react";
import Link from "next/link";
import ProviderStatusBadge from "./ProviderStatusBadge";
import DeleteProviderDialog from "./DeleteProviderDialog";

interface ProviderTableProps{
  providers:{
    id: number;
    providerName:string;
    website:string | null;
    description?:string | null;
    isActive:boolean;
  }[];
}

export default function ProviderTable({providers,}:ProviderTableProps) {
  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b border-slate-100">
        <h2 className="text-base sm:text-lg font-semibold text-slate-900">All Providers</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          {providers.length} provider{providers.length !== 1 ? "s" : ""} available
        </p>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[768px]">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-none bg-slate-50/50">
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3">Provider Name</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3">Website</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3">Description</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3">Status</TableHead>
                <TableHead className="font-semibold text-slate-600 text-xs uppercase tracking-wider py-3 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {providers.map((provider) => (
                <TableRow key={provider.id} className="border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <TableCell className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-100 to-blue-100 flex items-center justify-center flex-shrink-0">
                        <Globe size={16} className="text-violet-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 truncate">{provider.providerName}</p>
                        <p className="text-xs text-slate-500">ID: #{provider.id}</p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="py-4 whitespace-nowrap">
                    {provider.website ? (
                      <a
                      href={provider.website ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 hover:underline font-medium"
                    >
                      {provider.website.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      <ExternalLink size={12} className="flex-shrink-0" />
                    </a>
                    ):(
                      <span className="text-slate-400 text-sm">-</span>
                    )}
                  </TableCell>

                  <TableCell className="py-4">
                    <p className="text-slate-600 text-sm line-clamp-2 max-w-xs">
                      {provider.description || "-"}
                    </p>
                  </TableCell>

                  <TableCell className="py-4 whitespace-nowrap">
                    <ProviderStatusBadge
                      active={provider.isActive}
                    />
                  </TableCell>

                  <TableCell className="py-4">
                    <div className="flex justify-end gap-1.5">

                      <Link href={`/providers/${provider.id}`}>
                        <Button size="icon-sm" variant="ghost" className="text-slate-500 hover:text-blue-600 hover:bg-blue-50">
                          <Eye size={14} />
                        </Button>
                      </Link>

                      <Link href={`/providers/${provider.id}/edit`}>
                        <Button size="icon-sm" variant="ghost" className="text-slate-500 hover:text-amber-600 hover:bg-amber-50">
                          <Pencil size={14} />
                        </Button>
                      </Link>

                      <DeleteProviderDialog providerId={provider.id}/>

                    </div>
                  </TableCell>
                </TableRow>
              ))}

              {providers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-12 text-center">
                    <p className="text-slate-500">No providers found.</p>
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