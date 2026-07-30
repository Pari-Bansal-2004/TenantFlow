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
  const totalTenants = stats.totalTenants || 1;

const activePercentage = Math.round(
  (stats.activeTenants / totalTenants) * 100
);

const mailinPercentage = Math.round(
  (stats.mailinTenants / totalTenants) * 100
);

const cancelledPercentage = Math.round(
  (stats.cancelledTenants / totalTenants) * 100
);

const burnedPercentage = Math.round(
  (stats.burnedTenants / totalTenants) * 100
);
  const dashboardStats = [
    {
      title: "Total Providers",
      value: stats.totalProviders,
      description: "Registered providers",
      icon: Building2,
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
    },
    {
      title: "Total Tenants",
      value: stats.totalTenants,
      description: "All tenants",
      icon: Users,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Active Tenants",
      value: stats.activeTenants,
      description: "of total tenants",
      icon: CheckCircle,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      trend: `${activePercentage}%`,
      trendUp: true,
    },
    {
      title: "Mailin Tenants",
      value: stats.mailinTenants,
      description: "of total tenants",
      icon: Mail,
      iconBg: "bg-cyan-100",
      iconColor: "text-cyan-600",
      trend: `${mailinPercentage}%`,  
      trendUp: true,
    },
    {
      title: "Cancelled",
      value: stats.cancelledTenants,
      description: "of total tenants",
      icon: Ban,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      trend: `${cancelledPercentage}%`,  
      trendUp: false,
    },
    {
      title: "Burned",
      value: stats.burnedTenants,
      description: "of total tenants",
      icon: Flame,
      iconBg: "bg-rose-100",
      iconColor: "text-rose-600",
      trend: `${burnedPercentage}%`,  
      trendUp: false,
    },
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {dashboardStats.map((item) => (
        <StatsCard
          key={item.title}
          title={item.title}
          value={item.value}
          description={item.description}
          icon={<item.icon size={24} />}
          iconBg={item.iconBg}
          iconColor={item.iconColor}
          trend={item.trend}
          trendUp={item.trendUp}
        />
      ))}
    </div>
  );
}