import { Separator } from "@/components/ui/separator";

interface TenantSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function TenantSection({
  title,
  children,
}: TenantSectionProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        <Separator className="mt-2" />
      </div>

      {children}
    </div>
  );
}