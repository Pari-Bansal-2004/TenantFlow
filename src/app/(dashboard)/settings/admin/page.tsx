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

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Admin Management
          </h1>

          <p className="mt-1.5 text-sm sm:text-base text-slate-500">
            Create and manage administrator accounts.
          </p>
        </div>
        <div className="flex justify-start sm:justify-end gap-2 sm:gap-3 flex-wrap">
          <Link href="/settings">
            <Button variant="outline" className="text-sm">
              Back
            </Button>
          </Link>

          <Link href="/settings/admin/new">
            <Button className="text-sm">
              Add Admin
            </Button>
          </Link>
        </div>
      </div>

      <AdminTable admins={admins} />

    </div>
  );
}