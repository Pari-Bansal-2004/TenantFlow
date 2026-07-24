import Link from "next/link";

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

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Provider Management
          </h1>

          <p className="text-slate-500">
            Manage all providers
          </p>
        </div>

        <Link href="/providers/new">
          <Button>
            + Add Provider
          </Button>
        </Link>

      </div>

      <ProvidersClient providers={providers} />

    </div>
  );
}