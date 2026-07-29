"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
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
  const [isPending, startTransition] = useTransition();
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
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="px-6 py-3 text-left">Name</th>
            <th className="px-6 py-3 text-left">Username</th>
            <th className="px-6 py-3 text-left">Email</th>
            <th className="px-6 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {admins.map((admin) => (
            <tr
              key={admin.id}
              className="border-t"
            >
              <td className="px-6 py-4">
                {admin.name}
              </td>

              <td className="px-6 py-4">
                {admin.username}
              </td>

              <td className="px-6 py-4">
                {admin.email}
              </td>

              <td className="px-6 py-4">
                <div className="flex justify-end gap-2">

                  <Link
                    href={`/settings/admin/${admin.id}/edit`}
                  >
                    <Button
                      variant="outline"
                      size="icon"
                    >
                      <Pencil size={16} />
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
  );
}