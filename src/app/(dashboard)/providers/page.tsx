import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import ProvidersClient from "@/components/providers/ProvidersClient";
import { prisma } from "@/lib/prisma";

export default async function ProvidersPage() {
  const providers = await prisma.provider.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="space-y-6">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Provider Management
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            Manage all your service providers and their configurations
          </p>
        </div>

        <Link href="/providers/new">
          <Button className="gap-2 shadow-sm text-sm">
            <Plus size={16} /> Add Provider
          </Button>
        </Link>

      </div>

      <ProvidersClient providers={providers} />

    </div>
  );
}