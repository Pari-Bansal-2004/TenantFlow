import { Badge } from "@/components/ui/badge";

interface Props {
  active: boolean;
}

export default function ProviderStatusBadge({
  active,
}: Props) {
  return active ? (
    <Badge className="bg-green-600">
      Active
    </Badge>
  ) : (
    <Badge variant="secondary">
      Inactive
    </Badge>
  );
}