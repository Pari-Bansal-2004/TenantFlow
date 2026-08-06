import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import AdminTable from "@/components/admin/AdminTable";

export default async function AdminManagementPage() {

  const admins = await prisma.admin.findMany({
    orderBy: {
      id: "desc",
    },
    select: {
      id: true,
      name: true,
      username: true,
      email: true,
    },
  });

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Admin Management
          </h1>

          <p className="mt-2 text-slate-500">
            Create and manage administrator accounts.
          </p>
        </div>
<div className="mt-8 flex justify-end gap-3">
        <Link href="/settings">
          <Button variant="outline">
            Back
          </Button>
        </Link>

        <Link href="/settings/admin/new">
          <Button>
            Add Admin
          </Button>
        </Link>
</div>
      </div>

      <AdminTable admins={admins} />

    </div>
  );
}