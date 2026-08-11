"use client";

import Link from "next/link";
import { Pencil} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { deleteAdmin } from "@/actions/admin.actions";
import DeleteAdminDialog from "./DeleteAdminDialog";

interface Admin {
  id: number;
  name: string;
  username: string;
  email: string;
}

interface AdminTableProps {
  admins: Admin[];
}

export default function AdminTable({
  admins,
}: AdminTableProps) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const handleDelete = (id: number) =>{
    startTransition(async () => {
      const result = await deleteAdmin(id);
      alert(result.message);
      if (result.success) {
        router.refresh();
      }
    });
  }
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Name</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Username</th>
                <th className="px-4 sm:px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Email</th>
                <th className="px-4 sm:px-6 py-3 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>

            <tbody>
              {admins.map((admin) => (
                <tr
                  key={admin.id}
                  className="border-t hover:bg-slate-50/50 transition-colors"
                >
                  <td className="px-4 sm:px-6 py-4 text-sm text-slate-900">
                    {admin.name}
                  </td>

                  <td className="px-4 sm:px-6 py-4 text-sm text-slate-700">
                    {admin.username}
                  </td>

                  <td className="px-4 sm:px-6 py-4 text-sm text-slate-600 whitespace-nowrap">
                    {admin.email}
                  </td>

                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex justify-end gap-2">

                      <Link
                        href={`/settings/admin/${admin.id}/edit`}
                      >
                        <Button
                          variant="outline"
                          size="icon-sm"
                        >
                          <Pencil size={14} />
                        </Button>
                      </Link>

                      <DeleteAdminDialog
      onDelete={() => handleDelete(admin.id)}
    />

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}