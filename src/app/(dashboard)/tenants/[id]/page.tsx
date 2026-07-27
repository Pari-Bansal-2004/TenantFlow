import TenantDetails from "@/components/tenant/TenantsDetails";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function TenantDetailsPage({ params }: Props) {
  const { id } = await params;

  const tenant = await prisma.tenant.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      provider: true,
    },
  });

  if (!tenant) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <TenantDetails tenant={tenant} />
    </div>
  );
}