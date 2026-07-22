
import {
  CircleCheck,
  Flame,
  TriangleAlert,
  Users,
} from "lucide-react";

import { tenants } from "./tenant-data";

const totalTenants = tenants.length;

const activeTenants = tenants.filter(
  (tenant) =>
    !tenant.isTenantCancelled &&
    !tenant.isTenantBurned
).length;

const expiredTenants = tenants.filter(
  (tenant) =>
    tenant.tenantExpiredDate &&
    new Date(tenant.tenantExpiredDate) < new Date()
).length;

const burnedTenants = tenants.filter(
  (tenant) => tenant.isTenantBurned
).length;

export const dashboardStats = [
  {
    title: "Total Tenants",
    value: totalTenants,
    description: "Total registered tenants",
    icon: Users,
  },
  {
    title: "Active Tenants",
    value: activeTenants,
    description: "Currently Active",
    icon: CircleCheck,
  },
  {
    title: "Expired Tenants",
    value: expiredTenants,
    description: "Need Renewal",
    icon: TriangleAlert,
  },
  {
    title: "Burned Tenants",
    value: burnedTenants,
    description: "Marked as Burned",
    icon: Flame,
  },
];