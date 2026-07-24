import { providers } from "@/constants/provider-data";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ProviderStatusBadge from "@/components/providers/ProviderStatusBadge";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProviderDetailsPage({ params }: Props) {
  const { id } = await params;
  const provider = providers.find(
    (item) => item.id === Number(id)
  );

  if (!provider) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Provider Details</h1>
          <p className="text-slate-500">View provider information</p>
        </div>
        <Link href={`/providers/${provider.id}/edit`}>
          <Button>Edit Provider</Button>
        </Link>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Provider Name</p>
            <h3 className="mt-1 font-semibold">{provider.providerName}</h3>
          </div>
          <div>
            <p className="text-sm text-slate-500">Status</p>
            <div className="mt-2">
              <ProviderStatusBadge active={provider.isActive} />
            </div>
          </div>
          <div>
            <p className="text-sm text-slate-500">Website</p>
            <a
              href={provider.website}
              target="_blank"
              className="mt-1 block text-blue-600 hover:underline"
            >
              {provider.website}
            </a>
          </div>
          <div>
            <p className="text-sm text-slate-500">Description</p>
            <p className="mt-1">{provider.description}</p>
          </div>

          <div>
  <p className="text-sm text-slate-500">
    Created At
  </p>

  <p className="mt-1">
    {provider.createdAt}
  </p>
</div>

        </div>
      </div>
    </div>
  );
}
