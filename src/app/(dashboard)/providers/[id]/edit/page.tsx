
import ProviderForm from "@/components/providers/ProviderForm";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditProviderPage({ params }: Props) {
  const { id } = await params;
  const provider = await prisma.provider.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!provider) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Edit Provider</h1>
        <p className="text-slate-500">Update provider information</p>
      </div>
      <ProviderForm
        isEdit
        providerId={provider.id}
        defaultValues={{
          providerName: provider.providerName,
          website: provider.website ?? "",
          description: provider.description ?? "",
          isActive: provider.isActive,
        }}
      />
    </div>
  );
}
