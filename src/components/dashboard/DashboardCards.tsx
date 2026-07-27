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
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
      trend: "+12%",
      trendUp: true,
    },
    {
      title: "Total Tenants",
      value: stats.totalTenants,
      description: "All tenants",
      icon: Users,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      trend: "+8%",
      trendUp: true,
    },
    {
      title: "Active Tenants",
      value: stats.activeTenants,
      description: "Currently active",
      icon: CheckCircle,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      trend: "+5%",
      trendUp: true,
    },
    {
      title: "Mailin Tenants",
      value: stats.mailinTenants,
      description: "Mailin enabled",
      icon: Mail,
      iconBg: "bg-cyan-100",
      iconColor: "text-cyan-600",
      trend: "+24%",
      trendUp: true,
    },
    {
      title: "Cancelled",
      value: stats.cancelledTenants,
      description: "Cancelled tenants",
      icon: Ban,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      trend: "-3%",
      trendUp: false,
    },
    {
      title: "Burned",
      value: stats.burnedTenants,
      description: "Burned tenants",
      icon: Flame,
      iconBg: "bg-rose-100",
      iconColor: "text-rose-600",
      trend: "-1%",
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