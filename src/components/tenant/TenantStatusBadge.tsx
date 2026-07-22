import { Badge } from "@/components/ui/badge";

interface Props {
  status: "active" | "mailin" | "cancelled" | "burned";
}

export default function TenantStatusBadge({ status }: Props) {
  switch (status) {
    case "active":
      return (
        <Badge className="bg-green-600 hover:bg-green-700">
          Active
        </Badge>
      );

    case "mailin":
      return (
        <Badge className="bg-blue-600 hover:bg-blue-700">
          Mailin
        </Badge>
      );

    case "cancelled":
      return (
        <Badge variant="destructive">
          Cancelled
        </Badge>
      );

    case "burned":
      return (
        <Badge className="bg-orange-500 hover:bg-orange-600">
          Burned
        </Badge>
      );

    default:
      return null;
  }
}