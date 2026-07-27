import StatsCard from "./StatsCard";
import {
  Users,
  Building2,
  Mail,
  Ban,
  Flame,
  CheckCircle,
} from "lucide-react";

interface DashboardCardsProps {
  stats: {
    totalProviders: number;
    totalTenants: number;
    activeTenants: number;
    mailinTenants: number;
    cancelledTenants: number;
    burnedTenants: number;
  };
}

export default function DashboardCards({
  stats,
}: DashboardCardsProps) {
  const dashboardStats = [
    {
      title: "Total Providers",
      value: stats.totalProviders,
      description: "Registered providers",
      icon: Building2,
    },
    {
      title: "Total Tenants",
      value: stats.totalTenants,
      description: "All tenants",
      icon: Users,
    },
    {
      title: "Active Tenants",
      value: stats.activeTenants,
      description: "Currently active",
      icon: CheckCircle,
    },
    {
      title: "Mailin Tenants",
      value: stats.mailinTenants,
      description: "Mailin enabled",
      icon: Mail,
    },
    {
      title: "Cancelled",
      value: stats.cancelledTenants,
      description: "Cancelled tenants",
      icon: Ban,
    },
    {
      title: "Burned",
      value: stats.burnedTenants,
      description: "Burned tenants",
      icon: Flame,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {dashboardStats.map((item) => (
        <StatsCard
          key={item.title}
          title={item.title}
          value={item.value}
          description={item.description}
          icon={<item.icon size={28} />}
        />
      ))}
    </div>
  );
}