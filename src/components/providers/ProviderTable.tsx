import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Eye, Pencil, ExternalLink } from "lucide-react";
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
    <div className="rounded-xl border bg-white p-6">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Provider Name</TableHead>
            <TableHead>Website</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {providers.map((provider) => (
            <TableRow key={provider.id}>
              <TableCell className="font-medium">
                {provider.providerName}
              </TableCell>

              <TableCell>
                {provider.website ? (
                  <a
                  href={provider.website ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-blue-600 hover:underline"
                >
                  Open Website
                  <ExternalLink size={14} />
                </a>
                ):(
                  <span className="text-slate-400">-</span>
                )}
                
              </TableCell>

              <TableCell>
                {provider.description || "-"}
              </TableCell>

              <TableCell>
                <ProviderStatusBadge
                  active={provider.isActive}
                />
              </TableCell>

              <TableCell className="text-right">
                <div className="flex justify-end gap-2">

                  <Link href={`/providers/${provider.id}`}>
                    <Button size="icon" variant="outline">
                      <Eye size={16} />
                    </Button>
                  </Link>

                  <Link href={`/providers/${provider.id}/edit`}>
                    <Button size="icon" variant="outline">
                      <Pencil size={16} />
                    </Button>
                  </Link>

                  <DeleteProviderDialog providerId={provider.id}/>

                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}